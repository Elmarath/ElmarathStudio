---
sidebar_position: 1
---

# Overview

::plugin-links

::video ./how-it-works.mp4 A value changes in the online sheet, and the project follows: at runtime, in the UI and in the editor

**Live Sheets** keeps your game data live.

Your game reads a simple table of rows and columns, and the plugin keeps that table up to date from **any source you choose**: a **Google Sheet**, a **JSON address**, or **your own API**. Put your weapon stats, event texts or quest rules there, and read them in Blueprints. Change a number at the source and your game changes too: no new build, no patch.

Google Sheets and JSON come ready to use. For anything else you write a small **refresher** in Blueprint or C++, and the rest of the plugin works with it as it is. See [Bring Your Own API](./Extension-Points.md).

![Online data on the left, Live Sheets converting it in the middle, and the project using it at runtime and in the editor on the right](./img/LS_Showcase.webp)

---

## How It Works

```mermaid
flowchart LR
    A["Google Sheet<br/>JSON address<br/>or your own API"] -->|"Refresher<br/>fetches it"| B["Live Sheet<br/>rows and columns"]
    B -->|"Get Value<br/>reads a cell"| C["Your Blueprints<br/>UI and gameplay"]
```

1. You make a **Live Sheet** asset and tell it where the data comes from.
2. A **refresher** fetches the rows, now and then if you want.
3. Your Blueprints ask for a cell, for example *"Rifle, Damage"*, and get a ready-to-use number, text, color or Gameplay Tag.

:::note "Sheet" means table
A *sheet* is a table of rows and columns. It does not have to come from a spreadsheet. The refresher decides where the rows come from, and the rest of the plugin doesn't care.
:::

---

### ⭐ Key Benefits

- **No code needed to start.** Create an asset, pick a data source, read values with two nodes.
- **Any data source.** A Google Sheet (shared by link, no API key) and a JSON address come ready to use. For your own API, a server with a login, a database or a file, write your own refresher in Blueprint or C++.
- **Typed columns.** Say that a column holds numbers, true/false, colors or Gameplay Tags, and the plugin converts the text for you.
- **Auto refresh.** Update the data every few seconds or minutes while the game runs, or refresh when *you* decide.
- **Safe when the internet fails.** A failed refresh keeps the old rows. Rows saved in the asset ship with your game as a starting point.
- **See it before you play.** The asset has a *Preview* that shows every cell the way the game reads it.
- **Fix messy sheets.** Optional steps rename rows, join columns, or split `Strength_5 / Agility_3` into two columns.
- **Make it yours.** Add your own data source, reshaping step or value type, in Blueprint or C++.

---

### 🎮 Typical Use Cases

- **Balance without rebuilding:** damage, health, prices, drop rates. Designers edit the sheet, the game follows.
- **Live events and news:** a "Double XP Weekend" banner, a sale, an announcement. Turn it on from the sheet.
- **Feature flags:** a *true/false* column that turns a feature on or off for everyone.
- **Quests and requirements:** one row per quest, with Gameplay Tags for what the player needs.
- **Texts and tips:** loading screen tips, tutorial messages, shop descriptions.
- **Content lists:** a news carousel, an item shop, a "now playing" list. Add a row and it appears.
- **Your own backend:** your server or cloud function answers with today's offers, events or server settings, and the game follows. See [Bring Your Own API](./Extension-Points.md).

---

## The Five Pieces

| Piece | What it does | You make it as |
| --- | --- | --- |
| **Live Sheet** | The ID of one sheet, and the page where you set it up. | A Data Asset |
| **Refresher** | Fetches the rows. Comes as *Google Sheet* or *JSON URL*, or [write your own](./Extension-Points.md#a-refresher-of-your-own). | Picked inside the Live Sheet |
| **Manipulators** | Optional steps that reshape the rows after they arrive. | Picked inside the Live Sheet |
| **Column types** | Say what each column holds: number, true/false, color... | Picked inside the Live Sheet |
| **Live Sheet Subsystem** | Gives you the running sheet and refreshes it. | A Blueprint node |

:::note The asset is only an ID
The Live Sheet asset is not read while the game runs. You give it to the **Live Sheet Subsystem**, and the subsystem hands back the running data. That is why playing in the editor never changes your asset.
:::

---

## Good to Know

- **Read only.** The plugin reads from the source. It never writes to it.
- **Public data.** The built-in Google Sheet and JSON refreshers send a plain request with no login, so what they read must be open to anyone with the link. A refresher of your own can sign in to your API. Either way, whatever the game can read, a player can read: don't send secrets.
- **Pull, not push.** Live Sheets asks for new rows on a timer or when you say so. A source can't push rows into the game by itself. See [How Live Is It?](./Extension-Points.md#how-live-is-it).
- **Flat tables.** One row per thing, one column per property, one value per cell.
- **Not a save game.** It is for data *you* control, not for the player's progress.

---

## FAQ

### What is a Live Sheet?

It is an asset you add to your project that points at your online data, like a Google Sheet. Live Sheets reads that data and turns it into values Unreal can use, so you can change the data online without rebuilding your project.

### Do I need to know how to use APIs or JSON?

No. If your data is in a Google Sheet, paste its link into the Live Sheet and press **Refresh Now**. JSON and your own API are there if you ever need them. See [Data Sources](./Data-Sources.md).

### Which online sources can I use?

Google Sheets and JSON files from a web address work out of the box. If your data comes from your own backend or API, you can add your own refresher so Live Sheets reads it the same way. See [Bring Your Own API](./Extension-Points.md).

### Does it only work in the editor?

No. You can refresh data in the editor and also while your project is running. Either way, the values arrive as normal Unreal types.

### Which value types can I use?

Text, whole numbers, decimals, true/false, Gameplay Tags, soft object references, colors, vectors and lists. You pick the type for each column, and Live Sheets converts the text from your sheet into it. See the [Reference](./Reference.md).

### Can I use one sheet for many things?

Yes. A sheet can hold many rows and columns, for example inventory items, events or settings. Each row has a name, and you read any value by its row name and column.

### Do I need to write C++?

No. You set everything up in the editor and read the values with Blueprint nodes. Live Sheets is a C++ plugin with Blueprint support, and the source is included if you want to extend a step.

### Will it change my online data?

No. The plugin only reads from your source and fills the Live Sheet asset. It never writes back. When you refresh in the editor, it can also fill in the Value Maps and column settings of your Live Sheet asset.

### Do I have to rebuild or restart my project to see new data?

No. Press **Refresh Now** in the editor, or refresh from Blueprint while your project runs, and the new values appear as soon as they have downloaded.

---

## Requirements

- Unreal Engine 5.9
- A network connection on the player's device, if your source is online and you want to refresh while playing
- Works with Blueprints. C++ is optional.

---

## Next

1. [Quick Start](./Quick-Start.md): read your first value in ten minutes.
2. [Bring Your Own API](./Extension-Points.md): connect your own server or API.
3. [Use It In Your Game](./Using-In-Your-Game.md): how to build it into a real project.
4. [Example Project](./Example-Project.md): open a finished demo.
5. [Recipes](./Recipes.md): solutions for common needs.
