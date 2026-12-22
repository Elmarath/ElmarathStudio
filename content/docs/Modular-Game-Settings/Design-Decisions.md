---
sidebar_position: 6
---

# Design Decisions

Short notes on why the plugin works the way it does. You can skip this page and still use the plugin.

## Inspired by Lyra

Epic's Lyra Starter Game has a *GameSettings* plugin with a registry of setting objects, a mapping from setting type to widget, edit conditions, and change tracking. This plugin keeps those ideas.

The difference is who it is for. Lyra's settings are declared in C++. Here they are Data Assets and Blueprints, so a designer can add an option without a programmer and without recompiling.

## Decisions

**Three objects: Setting, Getter/Setter, Row.** The setting says *what* exists, the Getter/Setter says *where* the value lives, and the row says *how* it looks. A redesign can't break saving, and a new save system can't break the UI. The cost is more assets for the first setting.

**Settings are data.** A handful of kinds are written once in C++. Each setting is an entry in a Data Asset, not a class. The cost is that settings find each other by name, so a typo in a graph is possible. Asset validation catches the mistakes inside the asset, not the ones in your graphs.

**Every value is text.** One representation means one path for change checks, presets and events, and any type fits. Each kind decides how to read it: a Slider treats `"1"` and `"1.0"` as equal. **Args** carry what doesn't fit in one text. The cost is no compile-time type safety.

**Setting a value and saving it are separate.** **Set Value** changes the game and **Save Value** remembers it. That split is what makes a preview possible without touching the save file.

**The plugin never saves.** Every project already has a save system, and a second one would give two sources of truth. Your **Save Value** saves, so the game is the only source of truth.

**Edit an instance, never the asset.** Pending values live on a Registry Instance. Reverting is simple, tabs keep their changes, and two players never see each other's edits.

**Presets are derived.** A preset compares itself to the other settings each time. It can't go stale, and it returns to *High* if the player sets everything back.

**Rows are told what to show.** A row sends **Set Value** and waits for **On Setting Value Changed**. A value can change for many reasons, and this keeps one path for drawing it.

**Guard rails.** A chain of changes stops at depth 8 with a warning that names the setting.

**Extension points over options.** Custom kinds, fragments and widget overrides cover what the plugin didn't plan for. Key bindings, description panels and restart notices are all built this way.

## Limits

- It needs CommonUI.
- It ships no ready-made widgets. You build the rows.
- Values are text.
- A setting can only react to settings on its own page.
- It is list shaped. A layout like options around a 3D character needs your own UI on top of the registry.
- There is no built-in "keep these changes? 15…14…13" dialog.

If your game has three options that will never grow, hardcode them.

## Tests

The plugin has automation tests for the costly parts:

| Test | Protects |
| --- | --- |
| `ModularGameSettings.CacheOnly`, `.Preview`, `.SaveImmediately`, `.NoneMode` | Each Update Mode sets and saves only when it should. |
| `ModularGameSettings.EditConditions`, `.EditConditionDropsPreview` | Rules disable and hide correctly, and a preview is undone. |
| `ModularGameSettings.Presets` | Presets apply and fall back to *Custom*. |
| `ModularGameSettings.SettingValue`, `.Args`, `.ArgsWithOptionsAndPresets` | Values and their Args are kept. |
| `ModularGameSettings.Instances`, `.ListView` | Registry instances and the list stay in step. |
| `ModularGameSettings.WidgetLookup` | The right row is chosen: override, kind, then parent kind. |
