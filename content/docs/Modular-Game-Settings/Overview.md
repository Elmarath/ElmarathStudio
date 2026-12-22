---
sidebar_position: 1
---

# Overview

::plugin-links

**Modular Game Settings** is a bridge between your game settings and your user interface.

It works with any settings system: your own API or the existing Game User Settings. The plugin sets no look: any UMG widget can draw a setting. You set everything up in the editor, without any C++ code.

You decide which settings exist, where their values are saved, and how a row looks. The plugin handles the rest: Apply and Revert, previews, presets, settings that depend on each other, edit conditions and more.

![The Display page of a settings menu built with the plugin](./img/museum_Display.jpg)

## Features

- **Setting Registries are Data Assets.** Add a setting by adding an entry to a registry. (E.g. Display and Audio are registries.)
- **No C++ Needed.** Getters, setters, rules and widgets are objects that you extend with Blueprints.
- **Your UI.** The plugin has no style. Any widget can be a setting row.
- **Your save system.** Game User Settings, console variables, a SaveGame: the plugin doesn't care. You write the getters, setters and savers.
- **Update modes.** Each setting can wait for Apply, preview at once and be reverted, or save at once.
- **Apply and Revert in bulk**, across every page a list has shown.
- **Edit conditions.** Disable or hide a setting based on another, with a reason shown.
- **Presets** that change several settings at once, and follow them when the player changes one. (E.g. Overall Scalability.)
- **Built on CommonUI.** The list is a Common List View, and the ready row base is a Common Button, which helps with gamepad navigation.

## The Five Pieces

| Piece | What it does | You make it as |
| --- | --- | --- |
| **Getter/Setter** | Reads, sets and saves one value in your game. | A Blueprint class |
| **Registry** | Lists the settings on one page, like *Display* or *Audio*. | A Data Asset |
| **Row widget** | Draws one setting: a toggle, a slider, a dropdown. | A Widget Blueprint |
| **Widget Mapping** | Says which row widget draws which kind of setting. | A Data Asset |
| **List View** | Shows a registry inside your menu. | A widget you drag into your UI |

While the menu is open, each page is a **Registry Instance**: the live copy of a registry, holding what the player picked and hasn't saved. The List View makes it for you.

## Requirements

- Unreal Engine 5.9
- CommonUI (included with Unreal Engine, and turned on together with this plugin)

:::warning
The plugin **does not include** any premade UMG user interface. The widgets you see in the example project are not part of the plugin itself.

This is deliberate. Shipping UI content would make the plugin larger and harder to maintain, and it would force one look and structure on every project. The plugin is plain C++, so you can *build the interface your own way*.

To reuse the example widgets, open the example project and migrate the ones you want into your own project. You can edit them freely there without risking touching the plugin's content.
:::

## Next

1. [Quick Start](./Quick-Start.md): build one setting from start to finish.
2. [Example Project](./Example-Project.md): open a finished menu.
3. [Recipes](./Recipes.md): solutions for common needs.
