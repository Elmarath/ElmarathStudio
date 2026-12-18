---
sidebar_position: 1
---

# Overview

::plugin-links

**Modular Game Settings** is an Unreal Engine plugin for building settings menus: graphics, audio, controls, gameplay, accessibility, or anything else your player should be able to change.

It is built around one idea: **you know your game, the plugin knows settings menus.** You decide how a value is saved and how a row looks. The plugin takes care of everything in between.

![Placeholder for the showcase video of the settings menu](./img/M01_Showcase.png)

---

## The Problem It Solves

A settings menu looks like a weekend task. A checkbox for VSync, a slider for volume, done. Then the real requirements arrive:

- The player changes five things and presses **Discard**. All five have to go back.
- They switch from the Display tab to Audio and back. Their unapplied changes must still be there.
- **Resolution** should be greyed out in borderless fullscreen, with a reason why.
- **Graphics Quality: High** should set ten other settings, and switch to *Custom* when one of them is touched.
- It all has to work with a **gamepad**.
- And the UI artist wants to redesign every row next month.

None of these is hard alone. Together they usually become one enormous widget that nobody wants to open. This plugin solves them once, so your project only contains the parts that are specific to your game.

---

## ⭐ Key Benefits

- **Settings are data.** Adding a setting to the menu means adding an entry to a data asset.
- **Blueprint friendly.** Getters, setters, rules and widgets can all be made without writing C++.
- **Your UI, completely.** The plugin ships no visual style. Any UMG widget can be a row.
- **Your save system, completely.** Game User Settings, console variables, a SaveGame, an online profile: a setting doesn't care where its value lives.
- **Apply and Discard built in.** Changes are held aside until the player confirms them, across all tabs.
- **Settings can react to each other.** Disable, hide, or change one setting based on another, *before* anything is applied.
- **Presets that know when they no longer match.** *Low / Medium / High / Custom* without any bookkeeping.
- **Made for CommonUI.** Built on the Common List View, with gamepad focus handling included.

---

## How It Fits Together

There are five pieces. Once these click, you know the plugin.

```mermaid
flowchart LR
    subgraph data["What settings exist"]
        R["Registry<br/>one page of settings"] --> S["Setting<br/>VSync, Volume, ..."]
    end
    subgraph game["Where the value lives"]
        G["Getter/Setter<br/>read and write"] --> X["Game User Settings<br/>CVars, SaveGame, ..."]
    end
    subgraph ui["How it looks"]
        L["List View<br/>in your menu"] --> M["Widget Mapping<br/>kind → row widget"]
        M --> W["Your row widgets"]
    end
    S --> G
    R --> L
```

| Piece | In one sentence | You make it as |
| --- | --- | --- |
| **Getter/Setter** | Knows how to read and write one value in your game. | A Blueprint class |
| **Registry** | Lists the settings on one page, such as *Display* or *Audio*. | A Data Asset |
| **Row widget** | Draws one setting: a toggle, a slider, a dropdown. | A Widget Blueprint |
| **Widget Mapping** | Says which row widget draws which kind of setting. | A Data Asset |
| **List View** | Puts it all on screen, inside your own menu. | A widget you drag into your UI |

---

## Where to Go Next

| If you want to | Read |
| --- | --- |
| See it working in a few minutes | [Quick Start](./Quick-Start.md) |
| Understand how it thinks | [Core Concepts](./Core-Concepts.md) |
| Build your own menu UI | [Building the UI](./Building-The-UI.md) |
| Solve a specific problem | [Recipes](./Recipes.md) |
| Know *why* it is designed this way | [Design Decisions](./Design-Decisions.md) |
| Try a finished project | [Example Project](./Example-Project.md) |
| Look up a class or node | [Reference](./Reference.md) |

---

## At a Glance

| | |
| --- | --- |
| **Engine** | Unreal Engine 5.9 |
| **Platforms** | Windows, macOS, Linux |
| **Depends on** | CommonUI (included with Unreal Engine) |
| **Modules** | One runtime module |
| **Language** | C++, with the whole workflow exposed to Blueprints |
| **Tests** | Automation tests for apply/discard, edit conditions, presets and widget lookup |

:::note New to Unreal Engine?
That's fine. These docs explain terms like *Data Asset* and *Widget Blueprint* as they come up. Start with the [Quick Start](./Quick-Start.md) and follow it top to bottom.
:::
