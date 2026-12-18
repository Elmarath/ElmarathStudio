---
sidebar_position: 6
---

# Design Decisions

This page is about the engineering behind the plugin: what I chose, what I rejected, and what each choice costs. If you only want to *use* the plugin, you can skip it. If you're curious about *how I think*, this is the page to read.

## Why I Built It

:::info Placeholder T1
*Your story, in 3 to 6 sentences. What were you working on in Thrall Guard, what was painful about the settings menu, and what made you turn the solution into a plugin?*
:::

---

## The Inspiration: Lyra

Epic's **Lyra Starter Game** ships a plugin called *GameSettings*, and it is one of the best public examples of how to architect a settings menu. A lot of this plugin's vocabulary comes from studying it.

What I kept from Lyra, because it is right:

- **A registry of setting objects**, separate from the UI that shows them.
- **A mapping from setting type to widget**, so the data never references its own visuals.
- **Edit conditions** as small, composable rules.
- **Change tracking**, so Apply and Discard are a property of the system and not of each screen.
- **A list view with recycled rows**, built on CommonUI.

What I changed, because my goals were different. Lyra is a *sample game* for C++ teams to learn from and fork. I wanted a *plugin* that a designer can drop into any project.

| | Lyra GameSettings | Modular Game Settings |
| --- | --- | --- |
| **Declaring a setting** | C++ code in the registry class | An entry in a Data Asset |
| **Reading and writing values** | Data sources bound to C++ getter and setter functions | A Getter/Setter object, written in Blueprint or C++ |
| **Edit conditions** | C++ classes and lambdas | Blueprint classes |
| **Extra per-setting data** | Added to the setting classes | Fragments, without touching any class |
| **Presets** | Handled by setting-specific code | A built-in setting kind, configured as data |
| **Adding a new option** | Edit C++, recompile | Edit an asset, press Play |
| **Best for** | C++ teams who want to own and modify the whole stack | Teams who want to author settings without programmer time |

Neither is better in general. They optimize for different people.

---

## The Decisions

### 1. Split *what*, *where* and *how*

**Problem.** In a naive settings menu, one widget knows the label, reads Game User Settings, writes Game User Settings and draws a slider. A visual redesign can then break saving.

**Decision.** Three separate objects answer three separate questions. The **Setting** says *what* exists. The **Getter/Setter** says *where* the value lives. The **Row widget** says *how* it looks. None of them references the other two's concrete classes.

**Why.** These things change for different reasons and are often changed by different people: a designer adds an option, a programmer moves it to a new save system, a UI artist restyles it.

**Cost.** More assets for the first setting. The [Quick Start](./Quick-Start.md) has five steps where a hardcoded checkbox would have one. The payoff starts around the third setting.

### 2. Settings are data, behavior is code

**Problem.** If each setting is a class, a menu with sixty options means sixty classes.

**Decision.** There are only a handful of *kinds*, implemented once in C++. An individual setting is an instanced object inside a Data Asset.

**Why.** Most settings differ only in their label, their range and where they are stored. That is configuration, and configuration belongs in data.

**Cost.** Settings reference each other by name (`Find Setting "FullscreenMode"`), and names can be misspelled. I mitigate this with asset validation for duplicate names, preset entries and widget overrides, but a typo inside a Blueprint graph is still possible.

### 3. Every value is text

This is probably the most debatable decision in the plugin.

**Problem.** Settings are booleans, floats, enums, resolutions, keys, language codes. Apply, Discard, dirty checking, presets and UI events have to work for all of them.

**Alternatives considered.**
- *Templates* don't survive Unreal's reflection system, so Blueprints couldn't use them.
- *One event and one node per type* multiplies the API by the number of types, and custom types are still left out.
- *A variant or instanced struct* is type safe, but noticeably harder to work with in Blueprint, especially for newcomers.

**Decision.** A value is an `FString`. Each kind decides how to interpret it, through two virtual functions: `SanitizeValue` and `AreValuesEqual`. So a Slider knows that `"1"` and `"1.0"` are equal, and clamps `"999"` to its maximum.

**Cost.** No compile-time type safety, and a conversion in every getter/setter. I accepted this because settings change at human speed, a few times per session, so the runtime cost is irrelevant and the API simplicity is worth a lot.

### 4. The plugin never saves anything

**Problem.** It is tempting to ship a save system with a settings plugin.

**Decision.** It doesn't. Persisting a value is the job of your **Set Value**.

**Why.** Every project already has an opinion here: Game User Settings, a SaveGame, per-profile files, console platform APIs, a backend. A built-in save system would be the first thing many teams have to fight. It would also create a second source of truth, where the plugin's stored value and the engine's real value can disagree. By always reading through the getter, **the game is the only source of truth**.

**Cost.** "Why didn't my value persist?" is a question a new user can have. It's answered in the Quick Start and in [Troubleshooting](./Troubleshooting.md).

### 5. Edit a copy, never the asset

**Problem.** Unapplied changes need to live somewhere. Putting them in the Data Asset would leak runtime state into content, and putting them in the widgets would lose them when a row is recycled or a tab is switched.

**Decision.** The List View duplicates each registry the first time it is shown, and unapplied values live on the copy.

**Why.** Discard becomes trivial and reliable. Tab switching keeps changes for free. Two split-screen players can have the same page open without seeing each other's edits.

**Cost.** One more thing to know: code that wants the live settings has to ask the List View for them.

### 6. A preset's value is derived, not stored

**Problem.** The classic bug: the menu says *Graphics: High*, but the player turned shadows off ten minutes ago.

**Decision.** A Preset Setting stores nothing. Every time it is asked for its value, it compares its entries with the current values of the other settings and returns the first preset that matches, or *Custom*.

**Why.** State that is computed can't go stale. There is no "mark as custom" code to forget, and if the player manually sets everything back to the High values, the label correctly returns to *High*.

**Cost.** A few comparisons on every change. On a page of settings, this is not measurable.

### 7. Rows are told what to show

**Problem.** A value can change for many reasons: the player, a preset, another setting reacting, a discard. A row that updates itself on click will eventually show something false.

**Decision.** Rows never own state. They send `Set Value` and wait for `On Setting Value Changed`, even for their own clicks.

**Why.** There is one code path for drawing a value, so it is correct no matter who caused the change. It also makes recycled rows safe.

**Cost.** A row has to handle a short list of events instead of just one.

### 8. Protect the user from their own rules

**Problem.** Once settings can react to each other, someone will eventually make A change B and B change A. In a Blueprint-facing system, that shouldn't freeze the editor.

**Decision.** The registry tracks how deep a chain of changes is, stops it at eight levels, and logs which setting was involved.

**Why.** A plugin's failure modes are part of its API. A warning with a setting's name is something a user can fix. A stack overflow is not.

### 9. Escape hatches instead of options

**Problem.** Every project will need something I didn't think of. Answering that with more checkboxes makes a plugin harder to learn for everyone.

**Decision.** Keep the core small and give it a few general extension points: custom kinds, fragments, widget overrides, and interfaces for rows.

**Why.** *Key bindings*, *description panels* and *restart required* notices are all [buildable on top](./Recipes.md) without a single line of special support in the plugin. That is a good sign the abstractions are in the right place.

---

## Benefits and Cons

No tool fits every project. Here is the honest version.

### ✅ Benefits

- Adding a typical setting takes minutes and no C++.
- UI can be redesigned without touching any setting logic.
- Works with any save system.
- Apply, Discard, dirty state, dependencies and presets are solved once.
- Small surface area: one module, a handful of classes, one dependency.

### ⚠️ Cons

- **It needs CommonUI.** If your project doesn't use it, that's a new dependency to adopt.
- **It ships no ready-made widgets.** You build your rows. That's freedom for some teams and homework for others.
- **Values are strings.** You give up compile-time type checking.
- **Settings find each other by name.** Renaming a setting means updating the Blueprints that look it up.
- **Dependencies are per page.** A setting can react to settings in its own registry, not to ones on another tab.
- **It is list shaped.** The List View is made for rows of settings. A very custom layout, like options placed around a 3D character, needs your own UI on top of the registry.
- **No "keep these changes? 15…14…13" dialog out of the box.** Confirm-or-revert flows are up to your game.

### When I would not use it

If your game has three options that will never grow, hardcode them. This plugin starts paying for itself when the menu is expected to grow, change hands, or be redesigned.

---

## How I Verify It

The core logic is independent of any visual widget, which makes it testable. The plugin includes Unreal automation tests for the parts where bugs would be most expensive:

| Test | What it protects |
| --- | --- |
| `ModularGameSettings.ApplyAndDiscard` | Values are only written when they should be, and discarded values never reach a setter. |
| `ModularGameSettings.EditConditions` | Rules disable and hide correctly, and locked settings can't keep unapplied values. |
| `ModularGameSettings.Presets` | Presets apply their values and fall back to *Custom* when they stop matching. |
| `ModularGameSettings.WidgetLookup` | The right row widget is chosen: override first, then kind, then parent kind. |

Beyond the tests, the plugin is used for the real settings menu of **Thrall Guard**, and by the [example project](./Example-Project.md).

---

## What I Learned

:::info Placeholder T2
*2 to 4 sentences in your own words. For example: the hardest bug, a first design that you threw away, or what you would do differently. Recruiters tend to remember this part.*
:::
