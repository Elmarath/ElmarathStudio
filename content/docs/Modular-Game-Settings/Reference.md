---
sidebar_position: 8
---

# Reference

Everything the plugin gives you, in one place. Names are shown as they appear in the editor.

## Assets

### Modular Settings Registry

A Data Asset: one page of settings.

| Property | Description |
| --- | --- |
| **Display Name** | The page's name, for example for a tab title. |
| **Sections** | Titled groups. Each has a *Display Name*, *Settings* and optional *Fragments*. |
| **Fragments** | Extra data for the whole page. |
| **Widget Overrides** | Setting Name → row widget, for settings that should not use the mapped row. |

| Node | Description |
| --- | --- |
| **Get All Settings** | Every setting on the page, section by section. |
| **Find Setting** | The setting with this Setting Name, or nothing. |
| **Find Fragment** | The first page fragment of the given class. |
| **Has Unapplied Changes** | Whether anything on this page is waiting for Apply. |
| **Refresh Edit States** | Asks every edit condition again. |

### Modular Setting Widget Mapping

A Data Asset: which widget draws what.

| Property | Description |
| --- | --- |
| **Row Widgets** | Setting kind → row widget. A kind without an entry uses its parent kind's row. |
| **Section Widget Class** | The widget for section titles. Without one, no titles are shown. |

---

## Settings

### Modular Setting

The base of every kind.

| Property | Description |
| --- | --- |
| **Setting Name** | The ID. Unique on its page. Players never see it. |
| **Display Name** | The label the player sees. |
| **Apply Immediately** | Write every change at once, without waiting for Apply. |
| **Getter Setter** | Reads and writes the real value. |
| **Edit Conditions** | Rules that can disable or hide the setting. |
| **Fragments** | Extra data for your UI. |

| Node | Description |
| --- | --- |
| **Get Value** | The unapplied value if there is one, otherwise the saved value. |
| **Get Saved Value** | The value in use, as the getter returns it. |
| **Set Value** | Takes a new value from the player. Ignored while the setting is not editable. |
| **Is Dirty** | True when there is an unapplied value that differs from the saved one. |
| **Get Edit State** | Editable, Disabled or Hidden. |
| **Get Edit State Reason** | The text given by the edit condition. |
| **Find Fragment** | The first fragment of the given class. |
| **Get Registry** | The registry holding this setting. |
| **Get Owning Player** | The player whose menu this is. |

### Kinds

| Class | Own properties | Own nodes |
| --- | --- | --- |
| **Toggle Setting** | — | — |
| **Choice Setting** | **Options**: Value and Display Name pairs | **Get Options** (overridable), **Get Selected Option Index**, **Select Option** |
| **Preset Setting** | **Presets**: Value, Display Name, Setting Values. **Custom Display Name** | Inherits the Choice nodes |
| **Slider Setting** | **Minimum**, **Maximum**, **Step** (0 allows any value in the range) | — |
| **Action Setting** | — | **Set Value** runs the setter at once, every time |

---

## Blueprint Base Classes

### Modular Setting Getter Setter

| Event or node | Description |
| --- | --- |
| **Get Value** | Override. Return the value in use, as text. Called often, keep it quick. |
| **Set Value** | Override. Put the value into use, and save it if it should persist. |
| **On Changes Applied** | Override, optional. After all setters of an apply have run. Called on one getter/setter of each class that was written, with the list of changes. |
| **On Other Setting Changed** | Override, optional. Another setting on the page changed, applied or not. |
| **Get Setting** | The setting this object belongs to. |
| **Get Owning Player** | The player whose menu this is. |
| **Key To Value** / **Value To Key** | Convert between a Key and a setting value like `SpaceBar`. |

### Modular Setting Edit Condition

| Event | Description |
| --- | --- |
| **Get Edit State** | Override. Gets the setting, returns *Editable*, *Disabled* or *Hidden* and an optional reason. The strictest condition wins. |

### Modular Setting Fragment

No functions. Add variables, read them with **Find Fragment**.

---

## Widgets

### Modular Settings List View

| Property, node or event | Description |
| --- | --- |
| **Widget Mapping** | The mapping asset. Set it before Set Registry. |
| **Set Registry** | Shows a page. Call again with another registry to switch. |
| **Get Registry** | The live working copy of the shown page. |
| **Find Setting** | A setting of the shown page. |
| **Apply Changes** | Writes the unapplied values of every page this list has shown. |
| **Discard Changes** | Drops the unapplied values of every page this list has shown. |
| **Has Unapplied Changes** | Whether any shown page has something waiting. |
| **Refresh Edit States** | Asks every edit condition again. |
| **Focus First Setting** | Moves focus to the first setting. |
| **On Setting Value Changed** | *Event.* A value changed, applied or not. |
| **On Settings Applied** | *Event.* Values were written. Gives each setting with its old and new value. |
| **On Settings Discarded** | *Event.* Unapplied values were thrown away. |

### Modular Setting Entry Widget

A ready base for row widgets, based on Common Button.

| Node or event | Description |
| --- | --- |
| **Get Setting** | The setting the row is showing. |
| **Get Primary Gamepad Focus Widget** | Implement. Return the control that should get gamepad focus. |

---

## Interfaces

### Modular Setting Widget

For row widgets.

| Event | Description |
| --- | --- |
| **On Setting Assigned** | The row now shows this setting. |
| **On Setting Value Changed** | The value to draw. |
| **On Setting Dirty Changed** | The setting became changed, or unchanged. |
| **On Setting Edit State Changed** | Editable or Disabled, with the reason. |
| **On Setting Released** | The row is being put away. Reset it. |

### Modular Settings Section Widget

For section title widgets.

| Event | Description |
| --- | --- |
| **On Section Assigned** | The section's Display Name and its fragments. |

---

## Types

| Type | Fields |
| --- | --- |
| **Modular Setting Edit State** | `Editable`, `Disabled`, `Hidden` (from least to most strict) |
| **Modular Setting Option** | `Value`, `Display Name` |
| **Modular Setting Preset** | `Value`, `Display Name`, `Setting Values` |
| **Modular Setting Change** | `Setting`, `Old Value`, `New Value` |

---

## Logging

Everything the plugin wants to tell you is written to the Output Log under `LogModularGameSettings`. This includes a setting that has no usable row widget, and settings that keep changing each other (the chain stops at a depth of 8).
