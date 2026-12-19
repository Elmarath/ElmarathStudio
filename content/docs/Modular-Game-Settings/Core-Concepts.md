---
sidebar_position: 3
---

# Core Concepts

The [Quick Start](./Quick-Start.md) shows what to click. This page shows what is going on.

## Registries, Sections and Settings

A **Registry** is a Data Asset for one page of your menu. It holds **Sections**, and sections hold **Settings**. The order in the asset is the order on screen.

![A registry asset with a Display section containing choice, toggle and slider settings](./img/M03_RegistryAsset.png)

When you save a registry, the editor reports empty or duplicate Setting Names, presets that point at settings or values that don't exist, and widget overrides that don't exist.

---

## The Kinds of Setting

A setting's **kind** is its class. It decides which values are valid and which row draws it.

| Kind | For | Example value | Notes |
| --- | --- | --- | --- |
| **Toggle** | On or off | `"true"` | `"1"` and `"true"` are the same value. |
| **Choice** | One option from a list | `"2"` | Typed into the asset, or built at runtime by overriding **Get Options**. |
| **Slider** | A number in a range | `"0.75"` | Clamped to Minimum and Maximum, snapped to Step. |
| **Preset** | Sets several settings at once | `"High"` | Stores nothing. It shows whichever preset the other settings match. |
| **Action** | A button | *(none)* | Runs its setter every time. |

For anything else, such as a key binding, make a Blueprint child of **Modular Setting**. It becomes a new kind.

---

## Getter/Setters

A **Getter/Setter** knows where a value lives.

- **Get Value**: return the value in use.
- **Set Value**: put a new value into use, and save it if it should persist.
- **On Changes Applied** (optional): runs once after an Apply. Save here to write the disk once.
- **On Other Setting Changed** (optional): runs when another setting on the page changes.

All the values are strings, that is because all the saved values are stored in a string in some .ini file.

Variables marked *Instance Editable* show up on the setting in the registry, so one Blueprint can serve many settings.

:::note
This plugin made the choice of setting only one value per setting to simplify the system. So if you want to set multiple settings in one getter setter (For example 2 input slots for a input mapping row), you may have to use string operations in order to parse multiple setting values to a getter setter.
:::

---

## The Life of a Value

A setting can hold two values:

- the **saved value**: what the game uses now.
- the **unapplied value**: what the player picked but hasn't confirmed.

| Node | Returns |
| --- | --- |
| **Get Value** | The unapplied value if there is one, otherwise the saved value. This is what the menu shows. |
| **Get Saved Value** | What the game is using. |
| **Is Dirty** | True when the two differ. |

- **Apply** writes every dirty setting through its Getter/Setter.
- **Discard** drops every unapplied value.
- Picking the saved value again makes the setting clean.

![A change waiting to be applied, with Apply and Discard visible](./img/museum_Unapplied.jpg)

:::tip Apply Immediately
Enable **Apply Immediately** on a setting, like a volume slider, to write every change at once.
:::

---

## Working Copies

The registry asset is never changed at runtime. **Set Registry** makes a copy, and the List View keeps one copy per page. So unapplied changes survive tab switches, and **Apply Changes** and **Discard Changes** work on every page the list has shown.

To reach live settings from your code, use the List View's **Get Registry** or **Find Setting**, not the asset.

---

## Edit States

| State | The player sees |
| --- | --- |
| **Editable** | A normal row. |
| **Disabled** | A greyed out row, with your reason. |
| **Hidden** | No row. |

**Edit Conditions** decide the state. They are small Blueprints, asked again whenever a value changes. With several conditions, the strictest wins. A setting that becomes disabled or hidden drops its unapplied value.

A change can cause another change. The chain stops at a depth of 8, and a warning is written to `LogModularGameSettings`.

---

## Fragments

A **Fragment** is a Blueprint with any variables you like. Add it to a setting, section or registry, and read it with **Find Fragment**. The plugin gives fragments no meaning. Use them for descriptions, icons or a video etc.

:::tip
You can access these data fragments in your game setting panels to push notifications to screen, show "Requires Restart" prompt etc. They are just data that you manupilate and control.
:::