---
sidebar_position: 2
---

# Quick Start

Read the damage of a weapon from an online table and print it on the screen. It takes about ten minutes and needs no C++.

You don't need a sheet of your own yet. We host a small sample file you can use: a list of four weapons.

```text
https://elmarath.com/live-sheets/weapons.json
```

Open it in your browser to see the data. Each weapon is one row, with a *Damage*, a *FireRate*, a *ReloadSeconds* and a *Magazine* value.

---

## Install

Install **Live Sheets** like any other plugin ([Unreal's guide](https://dev.epicgames.com/documentation/unreal-engine/plugins-in-unreal-engine)). If you bought it, just enable it in *Edit → Plugins → Live Sheets* and restart the editor.

![SCREENSHOT: Edit, Plugins window with Live Sheets enabled](./img/LS_EnablePlugin.png)

---

## 1. Create a Live Sheet

A Live Sheet is the asset that stands for one table.

1. Right click in the Content Browser → **Live Sheets → Live Sheet**.
2. Name it `LS_Weapons`.
3. Double click it to open.

![SCREENSHOT: Content Browser right click menu showing Live Sheets, Live Sheet](./img/LS_CreateAsset.png)

---

## 2. Pick Where the Data Is

1. In the Details panel, open **Sheet** and click the **Refresher** dropdown.
2. Pick **JSON URL Refresher**.
3. Set **Url** to `https://elmarath.com/live-sheets/weapons.json`.
4. Leave **Row Key Field** as `Name`. That is the field that holds the name of each row.

![The Refresher dropdown in the Live Sheet details, listing None, Google Sheet Refresher and JSON URL Refresher](./img/LS_PickRefresher.webp)

---

## 3. Refresh in the Editor

1. Click **Refresh Now** at the top of the Details panel.
2. A green message says *Live Sheet refreshed*. Rows appear in **Preview**.
3. **Save the asset.** The rows are saved with it.

![The Refresh Now button, the green Live Sheet refreshed message and the Preview filled with rows](./img/LS_RefreshNow.webp)

:::tip Why save?
The saved rows are the **starting data** of your game. If the player has no internet, the game still has numbers to use. See [Use It In Your Game](./Using-In-Your-Game.md#4-save-a-copy-in-the-asset).
:::

---

## 4. Tell the Columns What They Hold

Every cell is text at first. Give each column a **type** so you get a real number back.

:::note This step is optional
Without a type, **Get Value** reads the text as whatever type you ask for. But typed columns give you a **Preview**, a **default value** for empty cells, and a column that cannot be read by mistake as the wrong thing. We recommend it.
:::

1. Open **Columns** inside **Sheet**. There is one entry per column.
2. For each column, click **Default Value** and pick a type:

| Column | Type |
| --- | --- |
| `Damage` | **Integer_Value** |
| `FireRate` | **Float_Value** |
| `ReloadSeconds` | **Float_Value** |
| `Magazine` | **Integer_Value** |
| `Name` | Leave empty. It is the row name. |

3. Look at **Preview**. Numbers are now shown as numbers.

![The Columns list of a Live Sheet, with a type for each column and a Value Map for the Mesh column](./img/LS_ColumnTypes.webp)

:::note What is the Default Value?
It is the value used when a cell is empty or cannot be read. Its *type* is what matters most. Read more in [How It Works](./Core-Concepts.md#column-types).
:::

---

## 5. Read a Value in Blueprint

In any Blueprint, for example your Level Blueprint:

1. Add **Event BeginPlay**.
2. Call **Get Live Sheet Subsystem**.
3. Drag from it and call **Get Sheet Data**. Set **Sheet Asset** to `LS_Weapons`.
4. Drag from the result and call **Get Value**:
   - **Row**: `Rifle`
   - **Column**: `Damage`
   - **Value Class**: `Integer_Value`
5. Drag from the result and read its **Value**. Connect it to **Print String**.

:::info Blueprint placeholder: LS_Weapons › Print the rifle's damage
Nodes to copy, left to right: **Event BeginPlay** → **Get Live Sheet Subsystem** → **Get Sheet Data** (Sheet Asset `LS_Weapons`) → **Get Value** (Row `Rifle`, Column `Damage`, Value Class `Integer_Value`) → **Value** → **Print String**.
:::

:::tip Two things called Value
**Get Value** (a function on the sheet) gives you a *value object*. That object has a variable named **Value** that holds the number. So you read it in two steps: first the function, then the variable.
:::

---

## 6. Play

Press **Play**. The screen prints `22`, the damage of the rifle.

![SCREENSHOT: The game viewport printing 22 on screen](./img/LS_QuickStartResult.png)

That's it. The game read a number from a table on the internet.

---

## 7. Keep It Fresh (Optional)

Right now the game uses the rows you saved in step 3. To download new rows while the game runs, pick one:

- **Auto refresh.** In the Live Sheet, turn on **Auto Refresh** and set **Auto Refresh Seconds**. The first refresh happens the first time you call **Get Sheet Data**, then it repeats.
- **Refresh on demand.** Call **Update Sheet** on the subsystem. It has an **On Updated** event that tells you when the new rows are in.

![SCREENSHOT: The Auto Refresh settings in the Live Sheet](./img/LS_AutoRefresh.png)

:::info Blueprint placeholder: Update Sheet with a callback
Nodes to copy: **Get Live Sheet Subsystem** → **Update Sheet** (Sheet Asset `LS_Weapons`) → its **On Updated** event → **Branch** on **Success** → **Print String** ("Updated" / "Could not update").
:::

---

## 8. Use Your Own Data

Ready for your own data? Swap the data source. Nothing else changes.

### A Google Sheet

1. Make a Google Sheet. Put the **column names in the first row** and one item per row below it. The first column is the row name.
2. Click **Share** and set it to **Anyone with the link → Viewer**.
3. In your Live Sheet, change the **Refresher** to **Google Sheet Refresher** and paste the share link into **Sheet Link**.
4. Click **Refresh Now**.

| Name | Damage | FireRate |
| --- | --- | --- |
| Pistol | 12 | 6.5 |
| Rifle | 22 | 9 |

### Your Own API

Live Sheets is not only for Google Sheets and JSON files. If your data lives on your own server, behind a login or in a database, write a small **refresher** for it, in Blueprint or C++. Pick it in the **Refresher** dropdown, and your Blueprints keep reading values the same way. See [Bring Your Own API](./Extension-Points.md).

More about the data sources in [Data Sources](./Data-Sources.md).

---

## Nothing Showing?

| Problem | Check |
| --- | --- |
| *Refresh Now* shows a red message | Read the message. It says what is wrong, for example a wrong link. |
| **Get Value** returns nothing | The row and column names match the sheet, and the **Value Class** matches the column type. |
| The game prints `0` | The asset has no saved rows yet. Click **Refresh Now** and save, or turn on **Auto Refresh**. |

More in [Troubleshooting](./Troubleshooting.md).
