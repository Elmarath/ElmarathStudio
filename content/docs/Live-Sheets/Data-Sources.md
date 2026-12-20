---
sidebar_position: 4
---

# Data Sources

A **Refresher** gets the rows. Live Sheets comes with two, and you can [write your own](./Extension-Points.md). Pick one in the Live Sheet, under **Sheet → Refresher**.

| Refresher | Use it when |
| --- | --- |
| **Google Sheet Refresher** | Your team edits the data in Google Sheets. The easiest to start with. |
| **JSON URL Refresher** | Your data is a JSON file, or an open address of your own backend that answers with JSON. |
| **Your own refresher** | Your data comes from your own API, a server that needs a login, a database or a file. See [Bring Your Own API](./Extension-Points.md). |

You can change the refresher later. The rest of your setup stays the same.

:::note The built-in refreshers send a plain request
Both send a plain `GET`, with no login and no custom headers. If your API needs a key or a token, write a refresher of your own. It is a small class, in Blueprint or C++.
:::

---

## Google Sheet

### 1. Prepare the sheet

- Put the **column names in the first row.**
- Every row below it is one item.
- The **first column** is the **row name** by default. Row names must be unique. A row with an empty name is skipped.
- Each tab is its own table.

| Name | Title | Active | Color |
| --- | --- | --- | --- |
| WeekendEvent | Double XP Weekend | TRUE | #F8D33F |
| SummerSale | Summer Sale | FALSE | #3FB8F8 |

![A Google Sheet with the column names in the first row and one row for every item](./img/LS_GoogleSheetLayout.webp)

### 2. Share it

Click **Share** and change *General access* to **Anyone with the link**, as **Viewer**. No sign in and no API key is needed.

![SCREENSHOT: The Google Sheets Share window set to Anyone with the link, Viewer](./img/LS_GoogleShare.png)

:::warning The link is public
Anyone who has the link can read the sheet. Never put passwords, keys or private player data in it.
:::

### 3. Fill in the refresher

| Property | What to put |
| --- | --- |
| **Sheet Link** | The share link of the sheet. The spreadsheet ID alone also works. |
| **Tab Name** | The name of the tab to read. Empty reads the first tab. |
| **Row Key Column** | The column that holds the row names. Empty uses the first column. |
| **Timeout Seconds** | How long to wait for Google. After that the refresh fails and the old rows are kept. |

![The Google Sheet Refresher settings: Sheet Link, Tab Name, Row Key Column and Timeout Seconds](./img/LS_GoogleRefresher.png)

Click **Refresh Now**. If it works, the Preview fills with your rows.

---

## JSON URL

The address must answer a normal `GET` request with a **JSON array of objects**. Each object is a row, and each field is a cell.

```json
[
  { "Name": "Pistol", "Damage": 12, "FireRate": 6.5 },
  { "Name": "Rifle", "Damage": 22, "FireRate": 9 }
]
```

| Property | What to put |
| --- | --- |
| **Url** | The address of the JSON file. |
| **Row Key Field** | The field that holds the row name. Default is `Name`. An object without it is skipped. |
| **Timeout Seconds** | How long to wait for the server. After that the refresh fails and the old rows are kept. |

![The JSON URL Refresher settings filled in, with the Url and Row Key Field, and the button row above them](./img/LS_JsonRefresher.png)

How JSON turns into cells:

| In the JSON | The cell is |
| --- | --- |
| `"Hello"` | `Hello` |
| `22` or `6.5` | `22` or `6.5` |
| `true` / `false` | `TRUE` / `FALSE` |
| `null`, a list or an object | Empty. Keep your JSON flat. |

:::tip Want a list in one cell?
Write it as text with `;` between the items: `"Requires": "Quest.Key.Bronze;Quest.Key.Silver"`. Then read it with **StringList_Value** or **GameplayTagList_Value**.
:::

Where can the JSON live? On any server that answers a `GET`: a file on your website, GitHub Pages, a cloud storage bucket, or your own backend, as long as it needs no login. You can try the plugin with our sample files:

- `https://elmarath.com/live-sheets/weapons.json`
- `https://elmarath.com/live-sheets/events.json`
- `https://elmarath.com/live-sheets/quests.json`

---

## Shape the Rows (Manipulators)

Sometimes the sheet is not laid out the way your game wants it. **Manipulators** fix that after the rows arrive, so you don't have to change the sheet.

Add them in the Live Sheet, under **Sheet → Manipulators**. They run **from top to bottom**, and each one gets the rows of the one above.

| Manipulator | What it does |
| --- | --- |
| **Row Name From Columns** | Gives every row a new name made from some of its columns. |
| **Combine Columns** | Adds a new column made by joining other columns. |
| **Split Value Pairs** | Splits one column of `Label_Number` pairs into one column per label. |
| **Multiple Manipulators** | Keeps a group of manipulators together as one step. |

![SCREENSHOT: The Manipulators list with Row Name From Columns added](./img/LS_Manipulators.png)

### Row Name From Columns

Your sheet has no single unique column, but two columns together are unique.

| Type | Rarity | Damage |
| --- | --- | --- |
| Weapon | Rare | 40 |
| Weapon | Epic | 60 |

Set **Columns** to `Type`, `Rarity`, **Prefix** to `Item_` and **Separator** to `_`. The rows are now called `Item_Weapon_Rare` and `Item_Weapon_Epic`.

If two rows get the same name, the first one stays and a warning is written to the log. A row whose new name is empty is dropped.

### Combine Columns

Same idea, but it keeps the row names and **adds a column**.

Add a rule with **New Column** `Id`, **Columns** `Type` and `Rarity`, **Separator** `_`. Every row gets a new `Id` column with `Weapon_Rare`, `Weapon_Epic`. Rules run top to bottom, so a rule can use the column a rule above it made.

### Split Value Pairs

One cell holds many numbers: `Strength_5 / Agility_3`.

| Name | Stats |
| --- | --- |
| Knight | Strength_5 / Agility_3 |
| Thief | Agility_8 |

Set **Source Column** to `Stats`, **Entry Separator** to ` / ` and **Pair Separator** to `_`. You get two new columns:

| Name | Stats | Strength | Agility |
| --- | --- | --- | --- |
| Knight | Strength_5 / Agility_3 | 5 | 3 |
| Thief | Agility_8 | | 8 |

A row without a label gets an empty cell, so the **default value** of that column is used. Give the new columns a type, for example **Integer_Value** with a default of `0`, in **Columns**.

---

## Next

- [Use It In Your Game](./Using-In-Your-Game.md)
- [Bring Your Own API](./Extension-Points.md): connect your own server, or write a reshaping step or a value type of your own.
