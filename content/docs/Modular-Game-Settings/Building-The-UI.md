---
sidebar_position: 4
---

# Building the UI

The plugin has no look of its own. This page covers everything you need to give it yours.

## Row Widgets

A row widget draws one setting. The easiest way to make one is a Widget Blueprint with **Modular Setting Entry Widget** as its parent.

It then receives five events:

| Event | When | What you usually do |
| --- | --- | --- |
| **On Setting Assigned** | The row starts showing a setting | Set the label, read fragments |
| **On Setting Value Changed** | There is a value to draw | Move the slider, check the box, select the option |
| **On Setting Dirty Changed** | The value became changed or unchanged | Show or hide a "modified" marker |
| **On Setting Edit State Changed** | The setting became editable or disabled | Grey out the control, show the reason |
| **On Setting Released** | The row is being put away | Reset your own visuals, unbind anything you bound |

To send the player's input back, call **Get Setting → Set Value**.

:::warning Rows are recycled
A list view only creates as many rows as fit on screen, and reuses them while the player scrolls. The row that showed *VSync* a second ago may now show *Motion Blur*. So draw everything again in **On Setting Assigned**, and undo your changes in **On Setting Released**.
:::

### Already Have Your Own Base Widget?

You don't have to use the provided parent. Any Widget Blueprint works if it implements two interfaces (*Class Settings → Interfaces*):

- **User Object List Entry** (from the engine)
- **Modular Setting Widget** (from the plugin)

---

## The Widget Mapping

A **Modular Setting Widget Mapping** is a Data Asset with a simple table: setting kind on the left, row widget on the right.

![A Widget Mapping asset pairing each setting class with the row widget that draws it](./img/M07_WidgetMapping.png)

When the list needs a row for a setting, it looks in this order:

```mermaid
flowchart TD
    A["A setting needs a row"] --> B{"Does the registry have a<br/>Widget Override for<br/>this Setting Name?"}
    B -- yes --> C["Use the override"]
    B -- no --> D{"Is the setting's class<br/>in the Widget Mapping?"}
    D -- yes --> E["Use the mapped row"]
    D -- no --> F{"Is its parent class<br/>in the mapping?"}
    F -- yes --> E
    F -- no --> G["No row is shown, and a warning<br/>is written to the Output Log"]
```

Two useful consequences:

- **A custom kind inherits its parent's look.** A *Screen Resolution* setting that is a child of Choice Setting uses your choice row until you give it its own.
- **One special setting can look special.** Add it to the registry's **Widget Overrides**, for example a brightness slider with a preview image, without creating a new kind.

---

## The List View

**Modular Settings List View** is the widget you place in your menu. It is a Common List View that knows how to show a registry.

| You want to | Call |
| --- | --- |
| Show a page, or switch to another | **Set Registry** |
| Save the player's changes | **Apply Changes** |
| Throw them away | **Discard Changes** |
| Enable or disable your Apply button | **Has Unapplied Changes** |
| Re-check rules after something outside the menu changed | **Refresh Edit States** |
| Put gamepad focus on the first row | **Focus First Setting** |

And it has three events to bind to: **On Setting Value Changed**, **On Settings Applied** and **On Settings Discarded**.

![The settings list view selected in the UMG designer, with its Widget Mapping set in the Details panel](./img/M08_ListViewDesigner.png)

---

## Tabs

Make one registry per tab, and call **Set Registry** when a tab is selected. That's all.

The same List View keeps a working copy of each page, so a player can change something under *Display*, go to *Audio*, change something there, and press **Apply** once for both.

---

## Section Titles

To show headers between groups of rows:

1. Create a Widget Blueprint that implements **User Object List Entry** and **Modular Settings Section Widget**.
2. In **On Section Assigned**, set your text to the *Display Name*. You also get the section's fragments, if you want an icon.
3. Set it as the **Section Widget Class** in your Widget Mapping.

Without a section widget, no titles are shown. A section whose settings are all hidden hides its title too.

---

## A Description Panel

Many games show a description of the focused setting on the side of the screen. You can build that with a fragment:

1. Create a Blueprint with **Modular Setting Fragment** as the parent. Add a `Description` text variable.
2. Add it to the **Fragments** of the settings that need one, and write the text.
3. Bind to the List View's **On Item Is Hovered Changed**, cast the item to **Modular Setting**, call **Find Fragment** and show the text in your panel.

---

## Gamepad Support

- Call **Focus First Setting** when your menu activates, so a controller has a place to start.
- Section titles are skipped by navigation automatically.
- In a row based on *Modular Setting Entry Widget*, implement **Get Primary Gamepad Focus Widget** and return the control that should get focus, for example the slider.
- Apply and Discard can be bound to gamepad buttons with CommonUI's input actions.

![Placeholder for a video of navigating the settings menu with a gamepad](./img/M16_Gamepad.png)
