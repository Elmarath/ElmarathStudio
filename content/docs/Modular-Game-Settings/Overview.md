---
sidebar_position: 1
---

# Overview

::plugin-links

**Modular Game Settings** is a bridge between your game settings and your user interface.

It is a system-agnostic tool: use your own settings API or the existing Game User Settings. It is also UI-agnostic: use whatever UMG widgets you like. It lets you handle your settings in the editor, without any C++ code.

You decide which settings exist, where their values are saved, and how a row looks. The plugin handles the rest: Bulk Apply and Discard, presets, settings that depend on each other, edit conditions and more.

![The Display page of a settings menu built with the plugin](./img/museum_Display.jpg)

## Features

- **Setting Registries are Data Assets.** Add a setting by adding an entry into a registry. (E.g. Display, Audio are registries.)
- **No C++ Needed.** Getters, setters, rules and widgets are objects that can be extended via Blueprints.
- **Your UI.** The plugin has no style. Any widget can be a setting row.
- **Your save system.** Game User Settings, console variables, a SaveGame: the plugin doesn't care. You just use your own getters and setters.
- **Bulk Actions on Settings** use multiple settings or even mutliple registries to update benchmark results, apply or settings in bulk or any action you want.
- **Edit conditions.** Disable or hide a setting based on another, with a reason shown.
- **Presets** that edits and get effected by multiple settings at once. (E.g. Overall Scalability.)
- **Built on CommonUI**, not needed, but for common gamepad requirements, plugin recommends to use Common UI derived widgets.

## The Five Pieces

| Piece | What it does | You make it as |
| --- | --- | --- |
| **Getter/Setter** | Reads and writes one value in your game. | A Blueprint class |
| **Registry** | Lists the settings on one page, like *Display* or *Audio*. | A Data Asset |
| **Row widget** | Draws one setting: a toggle, a slider, a dropdown. | A Widget Blueprint |
| **Widget Mapping** | Says which row widget draws which kind of setting. | A Data Asset |
| **List View** | Shows a registry inside your menu. | A widget you drag into your UI |

## Requirements

- Windows, macOS or Linux
- CommonUI (included with Unreal Engine)

## Next

1. [Quick Start](./Quick-Start.md): build one setting from start to finish.
2. [Example Project](./Example-Project.md): open a finished menu.
3. [Recipes](./Recipes.md): solutions for common needs.
