---
sidebar_position: 1
---

# Overview

::plugin-links

**Modular Game Settings** builds settings menus in Unreal Engine: graphics, audio, controls, gameplay, accessibility, anything the player can change.

You decide which settings exist, where their values are saved, and how a row looks. The plugin handles the rest: Apply and Discard, presets, settings that depend on each other, and the list on screen.

![The Display page of a settings menu built with the plugin](./img/museum_Display.jpg)

## Features

- **Settings are Data Assets.** Add a setting by adding an entry.
- **No C++.** Getters, setters, rules and widgets are Blueprints.
- **Your UI.** The plugin has no style. Any widget can be a row.
- **Your save system.** Game User Settings, console variables, a SaveGame: the plugin doesn't care.
- **Apply and Discard** across all tabs.
- **Edit conditions.** Disable or hide a setting based on another, with a reason shown.
- **Presets** that switch to *Custom* when they stop matching.
- **Built on CommonUI**, with gamepad focus included.

## The Five Pieces

| Piece | What it does | You make it as |
| --- | --- | --- |
| **Getter/Setter** | Reads and writes one value in your game. | A Blueprint class |
| **Registry** | Lists the settings on one page, like *Display* or *Audio*. | A Data Asset |
| **Row widget** | Draws one setting: a toggle, a slider, a dropdown. | A Widget Blueprint |
| **Widget Mapping** | Says which row widget draws which kind of setting. | A Data Asset |
| **List View** | Shows a registry inside your menu. | A widget you drag into your UI |

## Requirements

- Unreal Engine 5.9
- Windows, macOS or Linux
- CommonUI (included with Unreal Engine)

## Next

1. [Quick Start](./Quick-Start.md): build one setting from start to finish.
2. [Example Project](./Example-Project.md): open a finished menu.
3. [Recipes](./Recipes.md): solutions for common needs.
