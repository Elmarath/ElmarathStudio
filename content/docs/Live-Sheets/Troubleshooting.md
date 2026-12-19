---
sidebar_position: 10
---

# Troubleshooting and FAQ

:::tip Start with the Output Log
Open **Window → Output Log** and search for `LogLiveSheets`. When something goes wrong, the plugin says what and why. In the editor, **Refresh Now** also shows the same message in a red notification.
:::

## Refresh Problems

**"Sheet Link is empty." or "Url is empty."**
The refresher has no address yet. Fill in **Sheet Link** or **Url**.

**"No refresher is set."**
In the Live Sheet, open **Sheet** and pick a **Refresher**.

**"Could not reach Google Sheets." or "Could not reach (the address)."**
The device has no internet, or a firewall blocks the request. Open the address in a browser on the same machine.

**"Google did not return a sheet. Share it as 'Anyone with the link can view', and check the tab name."**
The sheet is private, or the **Tab Name** is wrong. Click **Share** in Google Sheets and set **Anyone with the link → Viewer**. Tab names must match exactly.

**"Google answered with code ..." or "The server answered with code ...".**
The link or the address is wrong, or the server is having a problem. Check the link and the tab name.

**"The tab has no rows below the column names."**
The first row of the tab holds the column names, and at least one row must come below it.

**"The first row has no column named ..."**
**Row Key Column** doesn't match any column name in the first row. Fix it or clear it to use the first column.

**"No rows found. Every row below the column names has an empty row name."** / **"No rows found. Check the address and that every object has the field ..."**
Every row needs a name. In a Google Sheet, fill the first column (or the **Row Key Column**). In JSON, give every object the **Row Key Field**, `Name` by default.

**"The answer is not a JSON array."**
The address must return a JSON **array** of objects, `[ {...}, {...} ]`. A single object, or a page of HTML, won't work.

**The refresh seems to do nothing.**
Only one refresh runs at a time. A new request while one is running shares it. If you wrote your own refresher, make sure it calls **Finish Refresh**, also on failure, and that its web request has a timeout.

---

## Reading Problems

**Get Value returns nothing.**
Check, in this order:

1. The **Row** and **Column** names match the sheet. They ignore upper and lower case, but not spelling or spaces.
2. The **Value Class** matches the column's type. A column typed `Integer_Value` can't be read as `Float_Value`. The log says so.
3. The column has a **type with a default value**, or the cell's text can really be read as the type you ask for.
4. The sheet has been refreshed. Without a refresh, the game uses the rows saved in the asset. Click **Refresh Now** and save.

**I get 0 or an empty text.**
A cell can't be read, or a row is missing, and your Blueprint reads **Value** from an empty result. Add an **Is Valid** check, see [Use It In Your Game](./Using-In-Your-Game.md#6-read-values-in-one-place).

**A Gameplay Tag column returns an empty value.**
The tag doesn't exist in your project. Create it in *Project Settings → Gameplay Tags*. If the text was added to the column's **Value Map** before the tag existed, delete that entry. The Value Map is checked first.

**A true/false column gives the wrong answer.**
Check the **Value Map** of the column. A word in it wins over the type's own reading. Words the type already knows (`TRUE`, `YES`, `1`, `ON` and so on) need no entry.

**A number shows as 0.**
The text is not a number (for example `12 dmg`), and the column's default value is `0`. Clean the cell in the sheet.

---

## Update Problems

**My change in the sheet doesn't show up.**
The game only downloads new rows when it refreshes. Turn on **Auto Refresh**, or call **Update Sheet**. Without them the game uses the rows saved in the asset.

**Auto refresh never starts.**
The timer starts the first time something calls **Get Sheet Data** for that sheet. Call it early, for example in your Game Instance.

**The packaged game has old data.**
The packaged game starts with the rows saved in the asset. Click **Refresh Now** on every Live Sheet, save, and package again. See [Save a Copy in the Asset](./Using-In-Your-Game.md#4-save-a-copy-in-the-asset).

**The asset is marked as changed after I click Refresh Now.**
That's normal. **Refresh Now** stores the rows in the asset. Save it. Playing in the editor never changes the asset.

**Row Name From Columns drops rows.**
Two rows that get the same name can't both stay: the first one is kept and a warning is logged. A row whose new name is empty is dropped. Add another column to the **Columns** list to make the names unique.

---

## FAQ

**Do I need to know C++?**
No. Everything in the [Quick Start](./Quick-Start.md) and the [Recipes](./Recipes.md) is done with Blueprints and assets. A refresher for your own API can be a Blueprint too, if you have a way to make web requests there. Otherwise write that one class in C++. See [Bring Your Own API](./Extension-Points.md).

**Can it write back to the sheet?**
No. Live Sheets only reads.

**Does the sheet need to be public?**
A Google Sheet must be shared as *Anyone with the link can view*. A JSON address can be on any server your players can reach, without a login. A refresher of your own can sign in to your API. Whatever the game can read, a player can read, so don't send secrets.

**Does the player need internet?**
Only to refresh. Without it, the game uses the rows saved in the asset, or the last rows it downloaded.

**What happens if the internet goes away while the game runs?**
The refresh fails, the old rows are kept, and the game goes on. Auto refresh tries again at the next interval.

**How big can a sheet be?**
It is meant for game data, like stats, texts and lists. Every refresh downloads the whole table, so keep each table to what your game needs.

**Does it work with several sheets at once?**
Yes. Make one Live Sheet asset per table. Each one refreshes on its own.

**Can one Google Sheet hold several tables?**
Yes. Use one tab per table, and one Live Sheet per tab with its **Tab Name** set.

**Does it work in multiplayer?**
Yes. Every machine downloads its own copy. For rules that must agree between players, let the server decide. See [Teams and Multiplayer](./Using-In-Your-Game.md#teams-and-multiplayer).

**Can I use my own API, server or database?**
Yes. Live Sheets is not tied to Google Sheets or JSON. Write a refresher of your own, in Blueprint or C++, and it works like the built-in ones, also for an API that needs a key or a login. See [Bring Your Own API](./Extension-Points.md#a-refresher-of-your-own).

**Can my server push changes to the game, for example with a WebSocket?**
The game asks, so a source can't push rows into it by itself. Keep the newest data in your refresher, and call **Update Sheet** when a message arrives. See [How Live Is It?](./Extension-Points.md#how-live-is-it).

**Can I make my own manipulator or value type?**
Yes, in Blueprint or C++. See [A Manipulator of Your Own](./Extension-Points.md#a-manipulator-of-your-own) and [A Value Type of Your Own](./Extension-Points.md#a-value-type-of-your-own).

**Which platforms?**
The built-in refreshers use Unreal's HTTP module, so they run wherever that does. A refresher of your own runs wherever its source works. Test on the platforms you ship to.
