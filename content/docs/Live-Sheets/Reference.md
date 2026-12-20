---
sidebar_position: 9
---

# Reference

Everything in one place. For a gentle walk-through, start with the [Quick Start](./Quick-Start.md).

---

## Live Sheet (the asset)

Create it with *right click → Live Sheets → Live Sheet*.

| Property | What it does |
| --- | --- |
| **Sheet** | The setup: the refresher, the manipulators and the columns. See [Live Sheet Data](#live-sheet-data). The game works on a copy of it. |
| **Auto Refresh** | Refresh the sheet again and again while the game runs. |
| **Auto Refresh Seconds** | Seconds between two refreshes. Smallest value is 1. Default 60. |
| **Preview** | Every cell the way the game reads it. Only for looking. Editing it changes nothing. |

![The button row of a Live Sheet: Refresh Now, Update Value Map, Clear Unused Columns and the Auto Update Value Map switch](./img/LS_EditorButtons.png)

| Button | What it does |
| --- | --- |
| **Refresh Now** | Downloads new rows right now and stores them in the asset. Save the asset to keep them for your packaged game. |
| **Update Value Map** | Fills the **Value Map** of each typed column, and updates the Preview. It adds the texts the type cannot read by itself, and every text of a **Boolean_Value** column. |
| **Clear Unused Columns** | Removes the **Columns** entries that no row has anymore, for example columns left over from another source. Their types and value maps are lost. Click **Refresh Now** first. |
| **Auto Update Value Map: On / Off** | A switch. On fills the Value Maps after every refresh and every change. Off leaves them alone, so you edit them by hand. **Update Value Map** works either way. |

The same actions are Blueprint nodes for Editor Utility Widgets: **Refresh Live Sheet In Editor**, **Update Live Sheet Value Map** and **Clear Unused Live Sheet Columns**. They only exist in the editor. To know when a refresh ends, bind **On Refreshed** and **On Refresh Failed** on the asset's **Sheet**.

---

## Live Sheet Data

The rows of one sheet, with the refresher that fills them and the manipulators that change them. Get it from **Get Sheet Data** while the game runs.

| Property | What it does |
| --- | --- |
| **Refresher** | Gets the rows. Pick **Google Sheet Refresher**, **JSON URL Refresher**, or your own. |
| **Manipulators** | Change the rows after the refresher got them. They run from top to bottom. |
| **Columns** | How each column is read. One entry per column, see [Column entries](#column-entries). |
| **Rows** | The cell text of every row. Filled by the refresher. Shown, not editable. |

| Function | What it does |
| --- | --- |
| **Refresh** | Asks the refresher for new rows. Does nothing while a refresh is running. |
| **Get Row Names** | The row names, in sheet order. |
| **Get Column Names** | Every column name found in the rows. |
| **Has Row** | True if the sheet has a row with this name. |
| **Get Value** | Reads one cell as the **Value Class** you pick. Inputs: **Row**, **Column**, **Value Class**. See [How a cell is read](#how-a-cell-is-read). |

| Event | Fires when |
| --- | --- |
| **On Refreshed** | The rows were replaced with fresh data. |
| **On Refresh Failed** | A refresh failed. Gives the **Message**. The old rows are kept. |

### Column entries

| Property | What it does |
| --- | --- |
| **Default Value** | The **type** of the column and its default value. Used when a cell is empty, or its text cannot be read. Leave it empty to read the column as the type you ask for in **Get Value**. |
| **Value Map** | What a text of this column means. The left side is the text in the sheet, the right side is its value. Checked **first**. |

### How a cell is read

**Get Value** gives you a **value object**. Read its **Value** variable. The result is empty (`None`) when:

- the row or the column does not exist,
- the column has a type that is **different** from the **Value Class** you asked for (a warning is logged),
- the column has **no type**, the text cannot be read as the type you asked for, and there is no default value,
- the **Value Class** is an abstract class such as **Live Sheet Value** and the column has no type.

For a typed column, the order is: **Value Map**, then the **default value** if the cell is empty, then the type's own reading, and the **default value** if that fails.

---

## Live Sheet Subsystem

A **Game Instance Subsystem**. Call **Get Live Sheet Subsystem** from any Blueprint.

| Function or event | What it does |
| --- | --- |
| **Get Sheet Data** | Gives the running data of a Live Sheet. The first call makes the copy, and starts auto refresh if the asset has it on. Input: **Sheet Asset**. |
| **Update Sheet** | Refreshes a sheet now, and starts its auto refresh timer again. Inputs: **Sheet Asset** and the **On Updated** event, which gives **Sheet Data**, **Sheet Asset** and **Success**. Several requests while a refresh runs share that refresh, and each one is answered once. |
| **On Sheet Updated** | Fires every time **any** sheet got fresh rows. Gives the **Sheet Asset** and the **Sheet Data**. Not when a refresh failed. |

In C++: **Update Sheet Native** takes a lambda instead of an event.

---

## Refreshers

### Google Sheet Refresher

| Property | Description |
| --- | --- |
| **Sheet Link** | The share link of the Google Sheet. The spreadsheet ID alone also works. |
| **Tab Name** | The tab to read. Empty reads the first tab. |
| **Row Key Column** | The column that holds the row names. Empty uses the first column. A row without a name is skipped. |
| **Timeout Seconds** | How long to wait for Google. Default 30. |

The first row of the tab holds the column names. The sheet must be shared as *Anyone with the link can view*. No sign in or API key.

### JSON URL Refresher

| Property | Description |
| --- | --- |
| **Url** | The address to call with an HTTP GET. It must return a JSON array of objects. |
| **Row Key Field** | The field that holds the row name. Default `Name`. An object without it is skipped. |
| **Timeout Seconds** | How long to wait for the server. Default 30. |

Both send a plain `GET` with no login and no custom headers.

### Your Own Refresher

Extend **Live Sheet Refresher** in Blueprint or C++. It shows up in the same **Refresher** dropdown. See [Bring Your Own API](./Extension-Points.md).

| Member | Description |
| --- | --- |
| **Refresh** (event) | Override it. Start getting the rows. |
| **Finish Refresh** (function) | Call it when you are done, also on failure. Takes **Success**, **Rows** and a **Message**. |
| **Rows** | A map of row name to **Live Sheet Row**. A **Live Sheet Row** holds a map of column name to cell text. |

---

## Manipulators

| Manipulator | Property | Description |
| --- | --- | --- |
| **Row Name From Columns** | **Columns** | The columns to join, in this order. |
| | **Prefix**, **Separator**, **Suffix** | Text before, between and after the joined values. Separator is `_` by default. |
| **Combine Columns** | **Rules** | A list of rules. Each has **New Column**, **Columns** and **Separator**. Rules run top to bottom. |
| **Split Value Pairs** | **Source Column** | The column that holds the pairs. |
| | **Entry Separator** | The text between two pairs. Default ` / `. |
| | **Pair Separator** | The text between the label and the number. Default `_`. The last one in a pair counts. |
| **Multiple Manipulators** | **Manipulators** | A group that runs as one step. A group may hold other groups. |

To make your own, extend **Live Sheet Manipulator** in Blueprint or C++ and override **Manipulate**. See [Bring Your Own API](./Extension-Points.md#a-manipulator-of-your-own).

---

## Value Types

Pick them as the **Default Value** type of a column, or as the **Value Class** of **Get Value**. Read the result's **Value** variable.

| Type | A cell like | Value |
| --- | --- | --- |
| **String_Value** | `Hello` | String. The text as it is. |
| **Integer_Value** | `22`, `1.00` | Integer. A decimal number is rounded. |
| **Float_Value** | `6.5`, `1`, `2.50` | Float. |
| **Boolean_Value** | `TRUE`, `FALSE`, `1`, `0`, `YES`, `NO`, `ON`, `OFF` (any letter case) | Boolean. |
| **StringList_Value** | `Sword;Axe` | Array of strings, split at `;`. |
| **GameplayTag_Value** | `Item.Weapon` | Gameplay Tag. The tag must exist. |
| **GameplayTagList_Value** | `Item.Weapon;Item.Rare` | Gameplay Tag Container. Tags that don't exist are skipped. |
| **Color_Value** | `#F8D33F`, `F8D33F`, `#F8D33FCC` | Linear Color. |
| **Vector_Value** | `1,2,3` or `X=1 Y=2 Z=3` | Vector. |
| **SoftObject_Value** | `/Game/Props/Sword.Sword`, `/Game/Props/Sword` or a copied reference | Soft Object Reference. The asset is not loaded. |

Integer, Float and Vector columns have no **Value Map**, because Unreal reads them itself.

To make your own type, extend **Live Sheet Value** in Blueprint or C++, add a **Value** variable and override **Set From Text**. See [Bring Your Own API](./Extension-Points.md#a-value-type-of-your-own).

---

## Good to Know

| Topic | Answer |
| --- | --- |
| **Log category** | `LogLiveSheets` |
| **Engine version** | Unreal Engine 5.9 |
| **Modules** | `LiveSheets` (runtime) and `LiveSheetsEditor` (editor only) |
| **Network** | The built-in refreshers use the engine's HTTP module. A refresher of your own can use any source. The plugin never writes to your sheet or server. |
| **User agent** | Requests send a plain `LiveSheets` user agent, so your project name is not sent to the server. |
