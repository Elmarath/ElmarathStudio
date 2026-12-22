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
| **Create Registry Instance** | Makes the live settings of this page for a player. Each call makes a new one. |
| **Find Fragment** | The first page fragment of the given class. |

### Modular Setting Widget Mapping

A Data Asset: which widget draws what.

| Property | Description |
| --- | --- |
| **Row Widgets** | Setting kind → row widget. A kind without an entry uses its parent kind's row. |
| **Section Widget Class** | The widget for section titles. Without one, no titles are shown. |

---

## Registry Instance

### Modular Settings Registry Instance

The live settings of one registry, with the pending values.

| Node or event | Description |
| --- | --- |
| **Get Registry** | The registry asset it was made from. |
| **Get All Settings** | Every setting on the page, section by section. |
| **Find Setting** | The setting with this Setting Name, or nothing. |
| **Apply Pending** | Calls Set Value for every pending setting, then Save Value for each. |
| **Revert Pending** | Goes back to the saved values, previews included. |
| **Get Pending Save Status** | Pending if anything on this page is pending. |
| **Refresh Edit States** | Asks every edit condition again. |
| **On Setting Value Changed** | *Event.* A value changed, applied or not. |
| **On Settings Applied** | *Event.* Values were set and saved. Gives each setting with its old and new value. |
| **On Settings Reverted** | *Event.* The pending changes were reverted. |

---

## Settings

### Modular Setting

The base of every kind.

| Property | Description |
| --- | --- |
| **Setting Name** | The ID. Unique on its page. Players never see it. |
| **Display Name** | The label the player sees. |
| **Update Mode** | Cache Only, Preview, Save Immediately or None. Not used by presets and actions. |
| **Getter Setter** | Reads, sets and saves the real value. |
| **Edit Conditions** | Rules that can disable or hide the setting. |
| **Fragments** | Extra data for your UI. |

| Node | Description |
| --- | --- |
| **Get Value** | The pending value if there is one, otherwise the saved value. |
| **Get Saved Value** | The last saved value. |
| **Set Value** | Takes a new value from the player and handles it by the Update Mode. Ignored while the setting is not editable. |
| **Get Pending Save Status** | Pending or Saved. |
| **Get Edit State** | Editable, Disabled or Hidden. |
| **Get Edit State Reason** | The text given by the edit condition. |
| **Find Fragment** | The first fragment of the given class. |
| **Get Registry Instance** | The instance holding this setting. |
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
| **Get Value** | Override. Return the value in use. Called often, keep it quick. |
| **Set Value** | Override. Put the value into use without saving it. May run more than once with the same value. |
| **Save Value** | Override, if the value should persist. Runs after Set Value on Apply, and on every pick of a Save Immediately setting. |
| **On Changes Applied** | Override, optional. After values were set and saved. Called on one getter/setter of each class that was written, with the list of changes. Not for previews. |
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
| **Set Registry** | Shows a page and returns its instance. Reuses the instance it already has for that registry. |
| **Set Registry Instance** | Shows an instance made elsewhere. |
| **Get Registry Instance** | The instance being shown. |
| **Find Setting** | A setting of the shown page. |
| **Apply Pending** | Applies every page this list has shown. |
| **Revert Pending** | Reverts every page this list has shown. |
| **Get Pending Save Status** | Pending if any shown page has something pending. |
| **Refresh Edit States** | Asks every edit condition again. |
| **Focus First Setting** | Moves focus to the first setting. |
| **On Setting Value Changed** | *Event.* A value changed, applied or not. |
| **On Settings Applied** | *Event.* Values were set and saved. Gives each setting with its old and new value. |
| **On Settings Reverted** | *Event.* The pending changes were reverted. |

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
| **On Setting Pending Save Status Changed** | The setting became Pending, or Saved. |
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
| **Modular Setting Value** | `Value` (text), `Args` (list of texts) |
| **Modular Setting Update Mode** | `Cache Only`, `Preview`, `Save Immediately`, `None` |
| **Modular Pending Save Status** | `Saved`, `Pending` |
| **Modular Setting Edit State** | `Editable`, `Disabled`, `Hidden` (from least to most strict) |
| **Modular Setting Option** | `Value`, `Display Name` |
| **Modular Setting Preset** | `Value`, `Display Name`, `Setting Values` |
| **Modular Setting Change** | `Setting`, `Old Value`, `New Value` |

---

## Logging

Everything the plugin wants to tell you is written to the Output Log under `LogModularGameSettings`. This includes a setting that has no usable row widget, and settings that keep changing each other (the chain stops at a depth of 8).
