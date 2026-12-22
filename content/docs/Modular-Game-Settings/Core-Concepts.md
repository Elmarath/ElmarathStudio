---
sidebar_position: 3
---

# Core Concepts

The [Quick Start](./Quick-Start.md) shows what to click. This page shows what is going on.

## Registries, Sections and Settings

A **Registry** is a Data Asset for one page of your menu. It holds **Sections**, and sections hold **Settings**. The order in the asset is the order on screen.

![A registry asset with a Display section containing choice, toggle and slider settings](./img/M03_RegistryAsset.png)

When you save a registry, the editor reports empty or duplicate Setting Names, presets with a missing or repeated value or that point at settings that don't exist, and widget overrides that don't match any setting.

---

## The Kinds of Setting

A setting's **kind** is its class. It decides which values are valid and which row draws it.

| Kind | For | Example value | Notes |
| --- | --- | --- | --- |
| **Toggle** | On or off | `"true"` | `"1"` and `"true"` are the same value. |
| **Choice** | One option from a list | `"2"` | Typed into the asset, or built at runtime by overriding **Get Options**. |
| **Slider** | A number in a range | `"0.75"` | Clamped to Minimum and Maximum, snapped to Step. |
| **Preset** | Sets several settings at once | `"High"` | Stores nothing. It shows whichever preset the other settings match. |
| **Action** | A button | *(none)* | Runs **Set Value** every time. |

For anything else, such as a key binding, make a Blueprint child of **Modular Setting**. It becomes a new kind.

---

## Getter/Setters

A **Getter/Setter** knows where a value lives.

- **Get Value**: return the value in use.
- **Set Value**: put a new value into use. Don't save it here. It can run more than once with the same value.
- **Save Value**: remember the value for next time.
- **On Changes Applied** (optional): runs once after values are saved.
- **On Other Setting Changed** (optional): runs when another setting on the page changes.

Variables marked *Instance Editable* show up on the setting in the registry, so one Blueprint can serve many settings.

---

## Setting Values

A value is a **Modular Setting Value**, with two parts:

- **Value**: the text, such as `"true"` or `"2560x1440"`.
- **Args**: an optional list of extra texts that is handed on to the Getter/Setter.

A String pin connects to a value pin and the other way round, so most graphs only deal with text. Two values are the same when their texts mean the same and their **Args** are identical. A change to the Args alone is a change of the value.

:::note
A setting holds one value. If one setting has to carry more, such as two input slots in one row, put the extra data in **Args** or make two settings.
:::

---

## Update Modes

**Update Mode** says what happens when the player picks a value.

| Mode | When the player picks | Apply Pending | Revert Pending |
| --- | --- | --- | --- |
| **Cache Only** (default) | Kept as pending. The game doesn't change. | Set Value, then Save Value. | The pick is dropped. |
| **Preview** | Kept as pending, and **Set Value** runs at once. | Set Value, then Save Value. | Set Value with the saved value. |
| **Save Immediately** | Set Value, then Save Value, at once. | Nothing to do. | Nothing to do. |
| **None** | The plugin does nothing with it. | Nothing to do. | Nothing to do. |

Preset and Action settings don't use an Update Mode. A preset hands its pick to the settings it lists, and each follows its own mode.

---

## The Life of a Value

A setting can hold two values:

- the **saved value**: what was last saved.
- the **pending value**: what the player picked but hasn't saved.

| Node | Returns |
| --- | --- |
| **Get Value** | The pending value if there is one, otherwise the saved value. This is what the menu shows. |
| **Get Saved Value** | The last saved value. During a preview the plugin remembers it, because your getter already returns the previewed value. |
| **Get Pending Save Status** | **Pending** when the two differ, otherwise **Saved**. |

- **Apply Pending** calls **Set Value** for every pending setting first, and then **Save Value** for each, so a save sees the finished state.
- **Revert Pending** goes back to the saved values.
- Picking the saved value again clears the pending value.

![A change waiting to be applied](./img/museum_Unapplied.jpg)

:::warning Close the menu cleanly
A previewed value stays in use until it is reverted. Call **Apply Pending** or **Revert Pending** before your menu closes.
:::

---

## Registry Instances

The registry asset is never changed at runtime. The live settings are in a **Modular Settings Registry Instance**, a copy that holds the pending values.

- **Set Registry** on the List View makes one and keeps it, one per registry. So pending changes survive tab switches, and **Apply Pending** and **Revert Pending** work on every page the list has shown.
- **Create Registry Instance** on a registry makes one yourself. Keep it in a variable and give it to a list with **Set Registry Instance**. Use this when a parent screen should apply several list views together.

Each call makes a new instance, and two instances don't know about each other's changes. To reach live settings from your code, use the instance (**Get Registry Instance → Find Setting**), not the asset.

---

## Edit States

| State | The player sees |
| --- | --- |
| **Editable** | A normal row. |
| **Disabled** | A greyed out row, with your reason. |
| **Hidden** | No row. |

**Edit Conditions** decide the state. They are small Blueprints, asked again whenever a value changes. With several conditions, the strictest wins. A setting that becomes disabled or hidden drops its pending value, and a preview of it is reverted.

A change can cause another change. The chain stops at a depth of 8, and a warning is written to `LogModularGameSettings`.

---

## Fragments

A **Fragment** is a Blueprint with any variables you like. Add it to a setting, section or registry, and read it with **Find Fragment**. The plugin gives fragments no meaning. Use them for descriptions, icons or videos.

:::tip
Read fragments in your settings screen to show notifications, a "Requires Restart" prompt and so on. They are just data that you read and act on.
:::
