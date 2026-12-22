---
sidebar_position: 7
---

# Example Project

Open a finished menu and take it apart. The settings menu in the Elmarath Museum is a production menu, small enough to read in an afternoon.

![The Display page of the example project, with the description panel](./img/museum_Display.jpg)

The example lives in the **Elmarath Museum**, an Unreal Engine project with one small demo level for each Elmarath plugin. Its Modular Game Settings museum is the settings menu above, working on a real level.

---

## Get It

1. Download the project from [github.com/Elmarath/ElmarathMuseum](https://github.com/Elmarath/ElmarathMuseum) and open `ElmarathMuseum.uproject` with **Unreal Engine 5.9**. It is a Blueprint project, so you don't need a compiler.
2. Install **Modular Game Settings** into your engine, or copy it into the project's `Plugins` folder. The paid plugins are not part of the project.
3. Open **Edit → Plugins**, search for `_GF_MUS_ModularGameSettings`, turn it on, and restart the editor.
4. Open the startup level and press **Play**. Walk into the gate and pick **Modular Game Settings** in the museum list. **Open Level** opens the demo.
5. In the demo level, walk into the *Open Game Settings Panel* gate.

:::warning Only turn on museums you own
A museum needs the plugin it shows. If you turn one on without its plugin, the editor shows an error when it loads. Turn the museum off again, or install the plugin, and restart. Read more about how it works in the [project's README](https://github.com/Elmarath/ElmarathMuseum#readme).
:::

---

## What It Showcases

| Feature | Where to see it | Explained in |
| --- | --- | --- |
| Multiple pages as tabs | Display, Audio, Controls, Game | [Building the UI](./Building-The-UI.md#tabs) |
| Preview and Revert | Display → change VSync or a quality setting | [Core Concepts](./Core-Concepts.md#update-modes) |
| Changes that wait for Apply | Display → Screen Resolution, or Audio | [Core Concepts](./Core-Concepts.md#the-life-of-a-value) |
| Options built at runtime | Display → Screen Resolution | [Recipes](./Recipes.md#build-a-list-of-options-at-runtime) |
| A setting reacting to another | Display → switch Fullscreen Mode, watch Resolution | [Recipes](./Recipes.md#change-a-value-when-another-setting-changes) |
| Edit conditions | Display → pick Windowed Fullscreen | [Recipes](./Recipes.md#disable-a-setting-based-on-another) |
| Quality presets and *Custom* | Display → Overall Scalability | [Recipes](./Recipes.md#quality-presets-with-a-custom-state) |
| Action settings | Display → Auto Detect Graphics, Controls → Revert To Defaults | [Core Concepts](./Core-Concepts.md#the-kinds-of-setting) |
| Custom setting kinds | Controls → Key Bindings | [Recipes](./Recipes.md#key-bindings) |
| Description side panel | Hover any setting | [Building the UI](./Building-The-UI.md#a-description-panel) |
| Gamepad navigation | Plug in a controller | [Building the UI](./Building-The-UI.md#gamepad-support) |

---

## How to Read It

A suggested path, about fifteen minutes:

1. **Play first.** Open the settings menu and try to break it. Change things, switch tabs, revert.
2. **Open a registry**, starting with `DA_Settings_Display`. Compare what you see in the asset with what you saw on screen, including each setting's **Update Mode**.
3. **Open one getter/setter**, such as `BPGS_VSync`. It's a few nodes. You can see its events in the [Quick Start](./Quick-Start.md#1-create-the-getter-setter).
4. **Open the Widget Mapping**, and follow one entry to its row widget.
5. **Read the interesting one.** `BPGS_ScreenResolution` reacts to another setting, and shows most of the plugin's ideas in a single Blueprint. Its events are in the [Recipes](./Recipes.md#change-a-value-when-another-setting-changes).

---

## How the Assets Are Named

| Prefix | What it is | Example |
| --- | --- | --- |
| `DA_Settings_` | A registry, one per tab | `DA_Settings_Audio` |
| `BPGS_` | A getter/setter | `BPGS_ShadowQuality` |
| `BPC_` | An edit condition | `BPC_ScreenResolution` |
| `BPS_` | A custom setting class | `BPS_ScreenResolutionSetting` |
| `WBP_SettingEntry_` | A row widget | `WBP_SettingEntry_Slider` |

---

## How the Demo Menu Is Built

- **The screen owns the pages.** `WBP_GameUserSettings` calls **Create Registry Instance** for each registry, then makes one `WBP_GameSetting_Registry` page per instance and registers it as a tab.
- **Each page is a list view.** The page gives its instance to the list with **Set Registry Instance**, and shows the description of the hovered setting in a side panel.
- **Apply and Revert act on every tab.** The screen registers the two input actions only while something is pending, and runs **Apply Pending** or **Revert Pending** on all instances. Applying shows a "Settings Applied!" notification.
- **Descriptions are a fragment.** `BPF_SettingDescription` holds the text shown in the side panel.
- **Rows are small, reusable pieces.** A rotator for choices, a toggle button, a slider, a key binding and an action button.

## What to Try

![A quality preset set to High, which changes every quality row](./img/museum_Preset.jpg)

- Change **Fullscreen Mode** and watch the resolution row. Revert puts everything back.
- Set **Overall Scalability** to *High*, then change one quality row by hand. The preset flips to *Custom*.
- Press **Auto Detect Graphics**. The suggestions arrive as pending changes you can still revert.
- Go to **Controls** and rebind a key.
