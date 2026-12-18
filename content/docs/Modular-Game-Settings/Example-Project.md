---
sidebar_position: 7
---

# Example Project

The best way to learn a UI plugin is to open a finished menu and take it apart.

The settings menu in the demo comes from **Thrall Guard**, the game this plugin was built for. So it is not a demo made to look good in a screenshot: it's a production menu, in a project small enough to read in an afternoon.

![The Display page of the example project: Screen Resolution disabled by an edit condition, and the description panel](./img/museum_Display.jpg)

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
| Apply and Discard | Change anything, then look at the bottom bar | [Core Concepts](./Core-Concepts.md#the-life-of-a-value) |
| Options built at runtime | Display → Screen Resolution | [Recipes](./Recipes.md#build-a-list-of-options-at-runtime) |
| A setting reacting to another | Display → switch Fullscreen Mode, watch Resolution | [Recipes](./Recipes.md#change-a-value-when-another-setting-changes) |
| Edit conditions | Display → pick Windowed Fullscreen | [Recipes](./Recipes.md#disable-a-setting-based-on-another) |
| Quality presets and *Custom* | Display → Quality | [Recipes](./Recipes.md#quality-presets-with-a-custom-state) |
| Action settings | Display → Auto Detect Graphics | [Core Concepts](./Core-Concepts.md#the-kinds-of-setting) |
| Custom setting kinds | Controls → Key Bindings | [Recipes](./Recipes.md#key-bindings) |
| Description side panel | Hover any setting | [Building the UI](./Building-The-UI.md#a-description-panel) |
| Gamepad navigation | Plug in a controller | [Building the UI](./Building-The-UI.md#gamepad-support) |

---

## How to Read It

A suggested path, about fifteen minutes:

1. **Play first.** Open the settings menu and try to break it. Change things, switch tabs, discard.
2. **Open a registry**, starting with `DA_Settings_Display`. Compare what you see in the asset with what you saw on screen.
3. **Open one getter/setter**, such as `BPGS_VSync`. It's a few nodes. You can see the same graph in the [Quick Start](./Quick-Start.md#1-tell-the-plugin-where-the-value-lives).
4. **Open the Widget Mapping**, and follow one entry to its row widget.
5. **Read the interesting one.** `BPGS_ScreenResolution` reacts to another setting, and shows most of the plugin's ideas in a single Blueprint. It is shown in full in the [Recipes](./Recipes.md#change-a-value-when-another-setting-changes).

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

- **One page widget per registry.** `WBP_GameUserSettings` creates a page for each registry and registers it as a tab. Each page has its own list view, the Apply and Discard prompts, and a side panel for the description of the hovered setting.
- **Apply and Discard act on every tab.** A page asks its sibling pages whether any of them has unapplied changes, so the prompts stay visible when the player moves to another tab, and Apply or Discard runs on all of them. If you build your own screen with one list view per page, do the same: ask every list view **Has Unapplied Changes**, then call **Apply Changes** or **Discard Changes** on each.
- **Descriptions are a fragment.** `BPF_SettingDescription` holds the text shown in the side panel.
- **Rows are small, reusable pieces.** A rotator for choices, a toggle button, a slider, and an action button.

## What to Try

![A quality preset set to High, which changes every quality row](./img/museum_Preset.jpg)

- Change **Fullscreen Mode** and watch the resolution row. The change stays marked as unapplied, and **Discard** puts everything back.
- Set **Overall Scalability** to *High*, then change one quality row by hand. The preset flips to *Custom*.
- Press **Auto Detect Graphics**. The suggestions arrive as pending changes you can still discard.
- Go to **Controls** and rebind a key.
