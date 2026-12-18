---
sidebar_position: 9
---

# Troubleshooting and FAQ

:::tip Start with the Output Log
Open **Window → Output Log** and search for `LogModularGameSettings`. When the plugin skips something, it usually says what and why.
:::

## Troubleshooting

**The list is completely empty.**
Check that **Set Registry** is called with a registry asset, that the registry has settings in its sections, and that **Widget Mapping** is set on the List View.

**One setting doesn't appear.**
Either its kind has no row in the Widget Mapping (the log will name the setting), or an edit condition is returning *Hidden*.

**I change a value and nothing happens in the game.**
That's Apply and Discard working. Call **Apply Changes** from a button, or check **Apply Immediately** on the setting.

**My value is back to the old one after restarting the game.**
The plugin doesn't persist values. Save it in your getter/setter's **Set Value**, or once in **On Changes Applied**. For Game User Settings, call `Apply Settings`.

**The Apply button does nothing for one setting.**
Check that its getter/setter is assigned and that **Set Value** is implemented. Also check that the setting is still *Editable*: a setting that becomes disabled drops its unapplied value.

**Set Value from my Blueprint is ignored.**
The setting is probably Disabled or Hidden right now. `Set Value` on a setting only works while it is Editable.

**Set Value from my Blueprint applies immediately, but I wanted it to wait for Apply.**
You're likely calling Set Value on the **getter/setter**. Call it on the **setting** (`Get Setting → Set Value`).

**A row shows data from another setting after scrolling.**
Rows are recycled. Reset your visuals in **On Setting Released** and draw everything in **On Setting Assigned**. See [Building the UI](./Building-The-UI.md#row-widgets).

**A row turns into a white box after being disabled and enabled again.**
Give the row widget a **Common Button Style** in its class defaults.

**The log says "Settings keep changing each other".**
Two settings are reacting to each other in a loop. The plugin stops the chain at a depth of 8. Check your **On Other Setting Changed** events, and make sure each one only reacts to the setting it cares about.

---

## FAQ

**Do I need to know C++?**
No. Everything in the [Quick Start](./Quick-Start.md) and the [Recipes](./Recipes.md) is done with Blueprints and assets.

**Do I need to know CommonUI?**
Not much. The plugin's List View and row base are CommonUI widgets, but you place and design them like any other UMG widget.

**Can I use my existing save system?**
Yes. A getter/setter can read and write anything your Blueprints or C++ can reach.

**Can I have tabs?**
Yes. One registry per tab, and one call to **Set Registry** when the tab changes. See [Tabs](./Building-The-UI.md#tabs).

**Can a setting depend on a setting from another tab?**
Not through **Find Setting**, which searches the setting's own registry. Keep settings that depend on each other on the same page, or read the other value from where it is saved.

**Can I add settings at runtime, for example from a mod or DLC?**
The plugin is designed around registries authored as assets. Settings whose *options* are dynamic are fully supported; settings that appear and disappear can be authored and then hidden with an edit condition.

**Is it replicated?**
No, and it doesn't need to be. A settings menu is local to a player. If a setting has to reach the server, do that in its setter like any other gameplay call.
