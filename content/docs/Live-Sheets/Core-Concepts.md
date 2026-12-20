---
sidebar_position: 3
---

# How It Works

Five short ideas. Once you know them, the rest of the plugin is easy to guess.

---

## Rows, Columns and Cells

A sheet is a table. Where it comes from, a Google Sheet, a JSON address or your own API, doesn't matter to the rest of the plugin.

| Name | Damage | FireRate |
| --- | --- | --- |
| Pistol | 12 | 6.5 |
| Rifle | 22 | 9 |

- A **row** is one thing: a weapon, a quest, an event. Every row has a unique **row name**, like `Rifle`. It is the ID you ask for.
- A **column** is one property: `Damage`, `FireRate`.
- A **cell** is one value, where a row and a column cross.

To read a cell you always give the **row name** and the **column name**. *"Rifle, Damage."*

:::note Names ignore upper and lower case
`Rifle`, `rifle` and `RIFLE` are the same row. The same goes for column names.
:::

---

## Cells Are Text First

The plugin stores every cell as text: `"22"`, `"TRUE"`, `"#F8D33F"`, `"Quest.Item.Rope"`. That includes data from your own API: a refresher hands over text, and the plugin converts it when you read it.

When you read a cell, you say **what type you want**, and the plugin converts it for you. That is the **Value Class** on the **Get Value** node.

| Type | A cell like | Gives you |
| --- | --- | --- |
| **Integer_Value** | `22` | A whole number |
| **Float_Value** | `6.5` | A decimal number |
| **Boolean_Value** | `TRUE`, `yes`, `1`, `on` | True or false |
| **String_Value** | `Double XP Weekend` | The text as it is |
| **Color_Value** | `#F8D33F` | A color |
| **GameplayTag_Value** | `Quest.Item.Rope` | A Gameplay Tag |
| **GameplayTagList_Value** | `Quest.Key.Bronze;Quest.Key.Silver` | A Gameplay Tag Container |
| **StringList_Value** | `Sword;Axe` | A list of texts |
| **Vector_Value** | `1,2,3` | A vector |
| **SoftObject_Value** | `/Game/Props/Sword.Sword` | A soft reference to an asset |

The result of **Get Value** is a small **value object**. Read its **Value** variable to get the data.

All of them are listed in the [Reference](./Reference.md#value-types). Need a type that isn't here, like a percent or a time span? [Make your own](./Extension-Points.md#a-value-type-of-your-own).

---

## Column Types

You can set the type of each column once, in the Live Sheet, instead of choosing it every time you read.

In the Live Sheet, open **Sheet → Columns**. There is an entry for every column. Each entry has:

- **Default Value:** the **type** of the column, and the value to use when a cell is empty or cannot be read.
- **Value Map:** teaches the column new words. For example, `Exists` means true and `Missing` means false.

A typed column is read in this order. The first step that applies wins:

1. **The text is in the Value Map.** Use the mapped value.
2. **The cell is empty.** Use the Default Value.
3. **The type can read the text.** Use the converted value.
4. **Anything else.** Use the Default Value.

So as long as the row and the column exist, a typed column **always gives you a value**, and your game never breaks on a typo in a cell. A column without a type has no safety net: if the text cannot be read, you get nothing back.

:::tip You don't have to fill the Columns list by hand
Click **Refresh Now** and the list is made for you, one entry per column. When you pick a type, the plugin adds the texts it cannot read by itself (like `Exists`) to the **Value Map**. A **Boolean_Value** column lists every text, `TRUE` and `FALSE` included. You only choose what they mean. **Update Value Map** does the same on demand. To stop the plugin from filling the Value Maps by itself, switch **Auto Update Value Map** to Off. It is the button next to **Refresh Now** on the Live Sheet. **Update Value Map** still works.
:::

![The Value Map of a Gameplay Tag column: each text on the left is turned into the Gameplay Tag on the right](./img/LS_ValueMap.png)

---

## The Asset and the Running Copy

There are two things with similar names. It helps to keep them apart.

| | Live Sheet (asset) | Live Sheet Data (running copy) |
| --- | --- | --- |
| **What** | The ID and setup page, in your Content Browser | The rows your game reads while it runs |
| **Made by** | You | The Live Sheet Subsystem, the first time you ask for it |
| **Changes when** | You edit it or click *Refresh Now* | Every refresh while the game runs |

When you call **Get Sheet Data**, the subsystem copies the asset's data and keeps the copy. Refreshes only change the **copy**. This is why playing in the editor never marks your asset as changed, and why a new play session starts again from the saved rows.

The subsystem lives as long as the game (it is a **Game Instance Subsystem**), so the running data survives level changes.

---

## Refreshing

A **refresh** asks the data source for new rows. This is what happens:

1. The **Refresher** fetches the data from its source: a web address, your own server, anything. This takes a moment, so the game keeps running.
2. The **Manipulators** reshape the rows, if you added any.
3. The rows **replace** the old ones. Then the **On Refreshed** events fire.

If anything goes wrong (no internet, a wrong link, a timeout), the **old rows are kept** and **On Refresh Failed** fires. The game always has data.

A few things to remember:

- **A refresh takes time.** Don't read the new data on the next node after **Update Sheet**. Wait for its **On Updated** event.
- **One at a time.** Asking for a refresh while one is running does nothing new. Every caller gets told when that refresh ends.
- **Every refresh replaces everything.** There are no partial updates.
- **The game asks, the source doesn't push.** A refresh starts on the Auto Refresh timer or when you call **Update Sheet**. See [How Live Is It?](./Extension-Points.md#how-live-is-it) if your source pushes data.

---

## When Does the First Refresh Happen?

Nothing is downloaded until you ask.

| Auto Refresh | What happens |
| --- | --- |
| **Off** | The game uses the rows saved in the asset. It only downloads when you call **Update Sheet**. |
| **On** | The first time you call **Get Sheet Data** for that sheet, a refresh starts right away. Then it repeats every **Auto Refresh Seconds**. |

:::warning The timer starts on the first request
Auto refresh does not start when the game starts. It starts when something first asks for that sheet. If you want a sheet to be fresh from the beginning, call **Get Sheet Data** early, for example in your Game Instance or main menu.
:::

---

## Next

- [Data Sources](./Data-Sources.md): set up Google Sheet and JSON, and reshape the rows.
- [Bring Your Own API](./Extension-Points.md): connect your own server.
- [Use It In Your Game](./Using-In-Your-Game.md): put it all together in a real project.
