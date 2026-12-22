---
sidebar_position: 4
---

# Building the UI

The plugin has no look of its own. You build the rows.

## Row Widgets

A row draws one setting. Make a Widget Blueprint with **Modular Setting Entry Widget** as the parent. It receives five events:

:::tip
You don't have to use `Modular Setting Entry Widget`. Your own class gets the same events if it implements **Modular Setting Widget** and **User Object List Entry**. The ready-made base is recommended because it hands gamepad focus to the row's control, which you would otherwise do yourself.
:::

| Event | When | Usually |
| --- | --- | --- |
| **On Setting Assigned** | The row starts showing a setting. | Set the label, read fragments. |
| **On Setting Value Changed** | There is a value to draw. | Move the slider, check the box. |
| **On Setting Pending Save Status Changed** | The setting became Pending or Saved. | Show or hide a "changed" marker. |
| **On Setting Edit State Changed** | The setting became editable or disabled. | Grey out the control, show the reason. |
| **On Setting Released** | The row is being put away. | Reset your visuals. |

To send the player's input back, call **Get Setting → Set Value**.

**On Setting Pending Save Status Changed** only fires when the status changes. Start with your marker hidden, and hide it again in **On Setting Released**. If a preview should look different from a change that is still waiting, check the setting's **Update Mode** too.

:::warning Rows are recycled
The list only creates the rows that fit on screen and reuses them while scrolling. Draw everything in **On Setting Assigned**, and undo it in **On Setting Released**. That is how a `List View` in Unreal Engine works. If you would like to learn more: [Docs](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/ListView?application_version=5.0)
:::

Give the row a **Common Button Style**, or it turns white when it is re-enabled.

---

## The Widget Mapping

A **Modular Setting Widget Mapping** pairs each setting kind with a row widget.

![A Widget Mapping asset pairing setting classes with row widgets](./img/M07_WidgetMapping.png)

The list picks a row in this order:

1. The registry's **Widget Overrides** entry for the Setting Name.
2. The mapping entry for the setting's class.
3. The mapping entry for its parent class.
4. Otherwise no row is shown, and a warning is logged.

So a custom kind uses its parent's row until you give it its own, and one special setting can look different through a Widget Override.

---

## The List View

**Modular Settings List View** is a Common List View that shows a registry.

| You want to | Call |
| --- | --- |
| Show a page, or switch pages | **Set Registry** |
| Show a page you made yourself | **Set Registry Instance** |
| Save the changes | **Apply Pending** |
| Undo them | **Revert Pending** |
| Enable your Apply button | **Get Pending Save Status** |
| Re-check rules after something outside the menu changed | **Refresh Edit States** |
| Give a controller a starting row | **Focus First Setting** |

Events: **On Setting Value Changed**, **On Settings Applied**, **On Settings Reverted**.

![The list view selected in the UMG designer](./img/M08_ListViewDesigner.png)

---

## Tabs

Make one registry per tab, and call **Set Registry** when a tab is selected. The list keeps an instance of each page, so one **Apply Pending** covers all tabs.

If each tab has its own list view, let the parent screen own the pages:

1. Call **Create Registry Instance** once for each registry, and keep the instances.
2. Give each list view its instance with **Set Registry Instance**.
3. Apply and revert by calling **Apply Pending** or **Revert Pending** on every instance.
4. Bind to each instance's **On Setting Value Changed**, **On Settings Applied** and **On Settings Reverted** to update your buttons.

---

## Section Titles

1. Create a Widget Blueprint that implements **User Object List Entry** and **Modular Settings Section Widget**.
2. In **On Section Assigned**, set your text to the *Display Name*.
3. Set it as the **Section Widget Class** in your Widget Mapping.

Without a section widget, no titles are shown. A section with only hidden settings hides its title.

---

## A Description Panel

1. Create a Blueprint with **Modular Setting Fragment** as the parent. Add a `Description` text variable.
2. Add it to the **Fragments** of each setting and write the text.
3. Bind to the List View's **On Item Is Hovered Changed**. Cast the item to **Modular Setting**, call **Find Fragment**, and show the text.

---

## Gamepad Support

- Call **Focus First Setting** when your menu activates.
- Section titles are skipped automatically.
- In a row based on *Modular Setting Entry Widget*, implement **Get Primary Gamepad Focus Widget** and return the control that should get focus. For example, the "Run" button of an `Action Setting` should get focus rather than the row itself.
- Bind Apply and Revert to gamepad buttons with CommonUI input actions.
