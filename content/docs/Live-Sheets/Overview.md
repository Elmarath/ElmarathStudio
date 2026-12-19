---
sidebar_position: 1
---

# Overview

::plugin-links

<!-- TODO: add the showcase clip (a number changes in the Google Sheet and the demo in the museum follows it) here, like the other plugins' Overview pages: cd site && npm run video -- <export> ../content/docs/Live-Sheets, then ::video ./<name>.mp4 Caption -->

**Live Sheets** keeps your game data in an online spreadsheet.

Put your weapon stats, event texts or quest rules in a **Google Sheet** (or a **JSON file** on a web server). The plugin downloads the rows, and you read them in Blueprints. Change a number in the sheet and your game changes too: no new build, no patch.

![SCREENSHOT: A Google Sheet with weapon stats on the left and the same numbers shown in the game on the right](./img/LS_Showcase.png)

---

## How It Works

```mermaid
flowchart LR
    A["Google Sheet<br/>or JSON file"] -->|"Refresher<br/>downloads it"| B["Live Sheet<br/>rows and columns"]
    B -->|"Get Value<br/>reads a cell"| C["Your Blueprints<br/>UI and gameplay"]
```

1. You make a **Live Sheet** asset and tell it where the data is.
2. The plugin downloads the rows, now and then if you want.
3. Your Blueprints ask for a cell, for example *"Rifle, Damage"*, and get a ready-to-use number, text, color or Gameplay Tag.

---

### ⭐ Key Benefits

- **No code needed.** Create an asset, pick a data source, read values with two nodes.
- **Google Sheets or JSON.** A Google Sheet only needs to be shared by link. No sign in, no API key.
- **Typed columns.** Say that a column holds numbers, true/false, colors or Gameplay Tags, and the plugin converts the text for you.
- **Auto refresh.** Update the data every few seconds or minutes while the game runs, or refresh when *you* decide.
- **Safe when the internet fails.** A failed refresh keeps the old rows. Rows saved in the asset ship with your game as a starting point.
- **See it before you play.** The asset has a *Preview* that shows every cell the way the game reads it.
- **Fix messy sheets.** Optional steps rename rows, join columns, or split `Strength_5 / Agility_3` into two columns.
- **Make your own.** Add your own data source, reshaping step or value type, in Blueprint or C++.

---

### 🎮 Typical Use Cases

- **Balance without rebuilding:** damage, health, prices, drop rates. Designers edit the sheet, the game follows.
- **Live events and news:** a "Double XP Weekend" banner, a sale, an announcement. Turn it on from the sheet.
- **Feature flags:** a *true/false* column that turns a feature on or off for everyone.
- **Quests and requirements:** one row per quest, with Gameplay Tags for what the player needs.
- **Texts and tips:** loading screen tips, tutorial messages, shop descriptions.
- **Content lists:** a news carousel, an item shop, a "now playing" list. Add a row and it appears.

---

## The Five Pieces

| Piece | What it does | You make it as |
| --- | --- | --- |
| **Live Sheet** | The ID of one sheet, and the page where you set it up. | A Data Asset |
| **Refresher** | Downloads the rows. Comes as *Google Sheet* or *JSON URL*. | Picked inside the Live Sheet |
| **Manipulators** | Optional steps that reshape the rows after they arrive. | Picked inside the Live Sheet |
| **Column types** | Say what each column holds: number, true/false, color... | Picked inside the Live Sheet |
| **Live Sheet Subsystem** | Gives you the running sheet and refreshes it. | A Blueprint node |

:::note The asset is only an ID
The Live Sheet asset is not read while the game runs. You give it to the **Live Sheet Subsystem**, and the subsystem hands back the running data. That is why playing in the editor never changes your asset.
:::

---

## Good to Know

- **Read only.** The plugin reads from the sheet. It never writes to it.
- **Public data.** A Google Sheet must be shared as *Anyone with the link can view*. Do not keep secrets in it.
- **Flat tables.** One row per thing, one column per property, one value per cell.
- **Not a save game.** It is for data *you* control, not for the player's progress.

---

## Requirements

- Unreal Engine 5.9
- Internet access on the player's device, if you want to refresh while playing
- Works with Blueprints. C++ is optional.

---

## Next

1. [Quick Start](./Quick-Start.md): read your first value in ten minutes.
2. [Use It In Your Game](./Using-In-Your-Game.md): how to build it into a real project.
3. [Example Project](./Example-Project.md): open a finished demo.
4. [Recipes](./Recipes.md): solutions for common needs.
