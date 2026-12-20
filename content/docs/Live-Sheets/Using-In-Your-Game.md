---
sidebar_position: 6
---

# Use It In Your Game

The [Quick Start](./Quick-Start.md) reads one value. This page is the plan for using Live Sheets in a real project, from the first sheet to the day you ship.

```mermaid
flowchart LR
    A["Your data source<br/>(sheet, JSON or your API)"] --> B["Live Sheet asset<br/>(setup + saved rows)"]
    B --> C["Live Sheet Subsystem<br/>(running copy, refreshes)"]
    C --> D["Your game data functions<br/>(one place that reads cells)"]
    D --> E["UI and gameplay"]
```

---

## 1. Decide What Goes in a Sheet

| Good fit | Not a good fit |
| --- | --- |
| Numbers designers keep tuning: damage, health, prices | The player's progress. Use a Save Game. |
| Texts: tips, descriptions, announcements | Secrets, keys, private data. Whatever the game can read, a player can read. |
| Event and sale settings with an on/off switch | Data with lists inside lists. Tables are flat. |
| Lists that grow: news, shop items, quests | Anything that has no safe fallback if the data is wrong. |

:::tip A good rule
If a designer asks *"can I change this without asking a programmer?"*, it probably belongs in a sheet.
:::

---

## 2. Design the Sheet

Column and row names are the **IDs** you type in Blueprints. Choose them with care.

- **One tab per table.** Weapons in one tab, quests in another.
- **Row name first.** Put the unique name in the first column, like `Rifle`.
- **Short column names.** `Damage`, `FireRate`. Avoid spaces and symbols: you will type them in Blueprints.
- **One value per cell.** For a list in a cell, write items with `;` between them.
- **Plain formats.** `TRUE` / `FALSE`, hex colors like `#F8D33F`, Gameplay Tags like `Quest.Item.Rope`.
- **Extra columns are fine.** A `Notes` column for your team is never read unless you ask for it.

:::warning Treat column names like an API
Adding a column is always safe. **Renaming or removing** one breaks every Blueprint that reads it. Tell the programmers before you do.
:::

---

## 3. Create One Live Sheet Per Table

For each tab you use in the game:

1. Create a **Live Sheet** asset. Name it `LS_` and the table: `LS_Weapons`, `LS_Events`.
2. Pick the refresher and fill in the link or URL.
3. Click **Refresh Now**.
4. Pick a **type** for every column you use. Check the **Preview**.

Keep them together, for example in `Content/Data/LiveSheets/`.

---

## 4. Save a Copy in the Asset

**Refresh Now** stores the downloaded rows **inside the asset**. When you save it, those rows go into your packaged game as the **starting data**.

That gives you:

- A game that **works offline**: with no internet, the game uses the saved rows.
- A game that is **correct on the first frame**, before the first download is done.

:::warning Refresh before you package
The saved rows are only as new as your last **Refresh Now**. Make it part of your release checklist: open every Live Sheet, click **Refresh Now**, save.
:::

---

## 5. Pick When to Refresh

| When | How | Good for |
| --- | --- | --- |
| **While playing, again and again** | Turn on **Auto Refresh** in the Live Sheet | Events, news, anything that changes during a session |
| **When the game starts** | Call **Update Sheet** in your Game Instance or main menu | Balance numbers |
| **When a screen opens** | Call **Update Sheet** in the widget's **Construct** | A shop, a news board, an event page |
| **On a button** | Call **Update Sheet** from the button | A developer menu, or a "refresh" button |
| **Never** | Do nothing. The saved rows are used. | Data that only changes with a patch |

Good to know:

- Auto refresh **starts the first time** something calls **Get Sheet Data** for that sheet. Call it early in your Game Instance if you want the timer running from the beginning.
- Calling **Update Sheet** also **restarts the timer**, so the next automatic refresh comes a full interval later.
- Don't refresh too often. Every 30 to 60 seconds is plenty for most games. The smallest allowed value is 1 second.

:::info Blueprint: BP_GameInstance › Init
**Event Init** → **Get Live Sheet Subsystem** → **Get Sheet Data** (Sheet Asset `LS_Weapons`), then the same for `LS_Events`. The return values are not used: the call is what starts auto refresh.
:::

---

## 6. Read Values in One Place

Don't scatter **Get Value** nodes over your whole project. Make **one Blueprint Function Library** (for example `BFL_GameData`) with a function for each thing the game needs:

- `Get Weapon Damage (Weapon Name) → Integer`
- `Is Event Active (Event Name) → Boolean`
- `Get Quest Requirements (Quest Name) → Gameplay Tag Container`

Inside each function: **Get Live Sheet Subsystem → Get Sheet Data → Get Value → Is Valid? → Value**. If the value is not valid, return a safe default.

Here is a real one from the museum: one **Get Value** for every column, each with its own **Value Class**.

![Four Get Value nodes reading the Friendly Name, Category, Version and Description columns of one row](./img/LS_GetValue.png)

:::info Blueprint: BFL_GameData › Get Weapon Damage
Function inputs **Weapon Name** (String) → **Get Live Sheet Subsystem** → **Get Sheet Data** (`LS_Weapons`) → **Get Value** (Row = Weapon Name, Column `Damage`, Value Class `Integer_Value`) → **Is Valid** → **Branch**: true returns **Value**, false returns `0`.
:::

Why do it this way?

- The rest of your game doesn't know that sheets exist. If a column is renamed, you fix **one** function.
- You can swap the data source later (Google Sheet today, [your own API](./Extension-Points.md) tomorrow) without touching gameplay.
- Every read has a safe fallback, in one place.

### Don't read every frame

Each **Get Value** call creates a small object. That's fine on a button press, but not in **Tick**. Read the values **when the data changes** (see the next step) and keep the numbers in your own variables.

---

## 7. React When the Data Changes

If a banner or a stat is on screen when new rows arrive, update it. There are two ways to hear about it.

| Event | Where | Fires when |
| --- | --- | --- |
| **On Sheet Updated** | The **Live Sheet Subsystem**. It gives you the *Sheet Asset* and the *Sheet Data*. | **Any** sheet got fresh rows, from any refresh. |
| **On Updated** | The **Update Sheet** node. | The refresh *you* asked for is done. It also tells you if it **failed**. |

This is **Update Sheet** with its **On Updated** pin wired to a custom event. The event receives the *Sheet Data*, the *Sheet Asset* and a *Success* flag.

![The Update Sheet node with its On Updated pin wired to a custom event](./img/LS_UpdateSheet.png)

For a widget that must always be current, use **On Sheet Updated**. Bind it with **Bind Event to On Sheet Updated** on the subsystem:

![Bind Event to On Sheet Updated on the Live Sheet Subsystem, wired to a custom event that receives the Sheet Asset and the Sheet Data](./img/LS_BindOnSheetUpdated.png)

The steps:

1. In **Construct**: **Get Live Sheet Subsystem → Assign On Sheet Updated**.
2. In the event, check the **Sheet Asset** is the one you care about, then redraw.
3. In **Destruct**: unbind it.

:::info Blueprint: WBP_EventBanner › Construct and On Sheet Updated
**Event Construct** → **Get Live Sheet Subsystem** → **Assign On Sheet Updated** → custom event **OnSheetUpdated (Sheet Asset, Sheet Data)** → **Branch** (Sheet Asset == `LS_Events`) → **Refresh Banner**. Then **Event Destruct** → **Unbind Event from On Sheet Updated**.
:::

---

## 8. Handle Failures

A refresh can fail: no internet, a wrong link, a server that is down, or a timeout (30 seconds by default). When it does:

- **The old rows are kept.** The game keeps working with the last good data.
- A warning goes to the **Output Log** (`LogLiveSheets`) that says what went wrong.
- Auto refresh **tries again** at the next interval.

If you need to tell the player, use the **Success** pin of **Update Sheet**'s **On Updated** event. The sheet data also has an **On Refresh Failed** event that carries the **message**.

:::tip Never wait for a refresh in gameplay
Gameplay should use the data it already has. If a screen *needs* fresh data (like a news board), show it when **On Updated** fires, and show the old data, or a "couldn't update" note, if it fails.
:::

---

## 9. Test Like a Player

Before you ship, try to break it:

- **No internet.** Turn off your network and play. The saved rows should be used.
- **A wrong link.** Change the link on purpose. The game must keep working, and the log says why.
- **A change in the sheet.** Edit a cell, wait for the next refresh and watch the game follow.
- **A typo in the sheet.** Write `abc` in a number cell. Typed columns fall back to the default value.
- **A deleted row.** Make sure your function returns a safe default.

---

## Teams and Multiplayer

**For teams.** Designers own the **sheet**. Programmers own the **column names** and the **Live Sheet assets**. If you want to test changes safely, copy the sheet, point a test Live Sheet at the copy, and switch the link back for release.

**For multiplayer.** Every machine has its own subsystem and downloads its own copy. Two players can see different numbers for a moment. For things that only *show* (news, banners), that's fine. For **rules that must agree**, like damage, let the **server** decide with its own copy and send the result to the clients.

---

## Before You Ship

- [ ] Your data source can be reached by every player, and holds no secrets. A Google Sheet is shared as **Anyone with the link → Viewer**. An API of your own only gives out what a player may see.
- [ ] Every Live Sheet: **Refresh Now**, then **save**.
- [ ] Every column you read has a **type**.
- [ ] Every read has a **safe default** for a missing row.
- [ ] The first **Get Sheet Data** for each sheet is called early, if you use **Auto Refresh**.
- [ ] You tested with no internet.

---

## Next

- [Recipes](./Recipes.md): step by step solutions for common needs.
- [Example Project](./Example-Project.md): see it in a real project.
