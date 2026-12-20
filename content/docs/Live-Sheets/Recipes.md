---
sidebar_position: 7
---

# Recipes

Each recipe stands on its own and starts with a goal. They use the nodes from the [Quick Start](./Quick-Start.md): **Get Live Sheet Subsystem → Get Sheet Data → Get Value → Value**.

---

## Tune Weapon Stats Without a Build

**Goal:** Designers change damage and fire rate in the sheet. The game follows.

1. Make a sheet with one row per weapon:

| Name | Damage | FireRate | Magazine |
| --- | --- | --- | --- |
| Pistol | 12 | 6.5 | 12 |
| Rifle | 22 | 9 | 30 |

2. Create `LS_Weapons`, pick a refresher, click **Refresh Now**.
3. Set the types: `Damage` and `Magazine` to **Integer_Value**, `FireRate` to **Float_Value**.
4. In your weapon Blueprint, read the values when the weapon is created, and keep them in variables.

:::info Blueprint placeholder: BP_Weapon › Event BeginPlay
Nodes to copy: **Event BeginPlay** → **Get Live Sheet Subsystem** → **Get Sheet Data** (`LS_Weapons`) → three **Get Value** nodes with Row = the weapon's name and Columns `Damage` (Integer_Value), `FireRate` (Float_Value), `Magazine` (Integer_Value) → **Set** Damage, Fire Rate and Magazine Size variables from each **Value**.
:::

:::tip Weapons already in your hands
Read the numbers when the weapon is *created*, or when you hear **On Sheet Updated**. That way a weapon already in the player's hand can pick up new numbers too.
:::

---

## Show a Live Event Banner

**Goal:** Show a banner for every event that is switched on in the sheet.

1. Make the sheet:

| Name | Title | Message | Active | Color |
| --- | --- | --- | --- | --- |
| WeekendEvent | Double XP Weekend | Earn twice the XP until Monday. | TRUE | #F8D33F |
| SummerSale | Summer Sale | Every skin is 25% off. | FALSE | #3FB8F8 |

2. Create `LS_Events`. Set the types: `Title` and `Message` to **String_Value**, `Active` to **Boolean_Value**, `Color` to **Color_Value**.
3. In your banner widget, loop over the rows. For every row, read **Active**. If it is true, read the **Title**, **Message** and **Color**, and make a banner.
4. Redraw when **On Sheet Updated** fires, so a banner appears or disappears while the player plays. See [Use It In Your Game](./Using-In-Your-Game.md#7-react-when-the-data-changes).

![SCREENSHOT: The event banner in the game, showing Double XP Weekend in yellow](./img/LS_RecipeEventBanner.png)

:::info Blueprint placeholder: WBP_EventBanner › Refresh Banner
Nodes to copy: **Clear Children** → **Get Live Sheet Subsystem** → **Get Sheet Data** (`LS_Events`) → **Get Row Names** → **For Each Loop** → **Get Value** (Row = Array Element, Column `Active`, Value Class `Boolean_Value`) → **Branch** on **Value** → true: **Get Value** `Title`, `Message` (String_Value) and `Color` (Color_Value) → **Create Widget** (banner) → set its texts and color → **Add Child**.
:::

---

## Turn a Feature On or Off

**Goal:** A *true/false* column that switches a feature for everyone, without a patch.

1. Make a sheet with a `Name` and an `Enabled` column. Rows: `NewShop`, `DoubleJump`, and so on.
2. Set `Enabled` to **Boolean_Value** with a default of **false**.
3. In your function library, make `Is Feature Enabled (Feature Name) → Boolean`. It reads **Enabled** and returns false when the row doesn't exist.
4. Before you use a feature, call it.

Decide what a **missing** row means. For a new, risky feature the safe answer is *off*. The default value of the column does exactly that: a cell the game cannot read is *false*.

---

## Quest Requirements With Gameplay Tags

**Goal:** Each quest lists what the player needs. Check it in one node.

1. **Create the Gameplay Tags first.** Add them in *Project Settings → Gameplay Tags*, for example `Quest.Key.Bronze`, `Quest.Key.Silver`, `Quest.Item.Rope`.
2. Make the sheet. Put several tags in one cell with `;` between them:

| Name | Title | Requires | Reward |
| --- | --- | --- | --- |
| OpenTheVault | Open the Vault | Quest.Key.Bronze;Quest.Key.Silver | Reward.Gold |
| CrossTheBridge | Cross the Bridge | Quest.Item.Rope | Reward.Silver |

3. Create `LS_Quests` and click **Refresh Now**.
4. Set the types: `Requires` to **GameplayTagList_Value**, `Reward` to **GameplayTag_Value**.
5. Read **Requires**. Its **Value** is a **Gameplay Tag Container**. Call **Has All** on the player's tags to see if they have everything.

:::info Blueprint placeholder: BFL_GameData › Can Start Quest
Nodes to copy: inputs **Quest Name** (String) and **Player Tags** (Gameplay Tag Container) → **Get Live Sheet Subsystem** → **Get Sheet Data** (`LS_Quests`) → **Get Value** (Row = Quest Name, Column `Requires`, Value Class `GameplayTagList_Value`) → **Value** → **Has All** (Player Tags) → **Return Value**.
:::

:::warning Create the tags before you refresh
A tag that doesn't exist cannot be read. If you click **Refresh Now** first, those texts are added to the column's **Value Map** with an empty value, and the Value Map is checked *first*. Create the tags, delete those entries from the **Value Map**, and click **Refresh Now** again.
:::

---

## Build a News List From a Google Sheet

**Goal:** A list of news items. Add a row to the sheet and a new item appears in the game.

1. Make a sheet: `Name` (a unique ID), `Title`, `Description`, `Version`, `Link`.
2. Create the Live Sheet with a **Google Sheet Refresher**. Set `Version` to **Float_Value** and the others to **String_Value**.
3. In your widget, call **Get Row Names**, then **For Each Loop**. For every row, create one item widget and fill it with **Get Value** (String_Value).
4. For an **Open Link** button, use **Launch URL** with the `Link` text.

![A news carousel in the game with one card for every row of the sheet](./img/LS_RecipeNews.webp)

:::info Blueprint placeholder: WBP_NewsList › Build List
Nodes to copy: **Event Construct** → **Get Live Sheet Subsystem** → **Get Sheet Data** → **Get Row Names** → **For Each Loop** → **Get Value** `Title`, `Description` (String_Value) and `Version` (Float_Value) → **Create Widget** (WBP_NewsItem) → set its values → **Add Child** to the list.
:::

:::note About pictures
Live Sheets gives you the **address** of a picture as text. Downloading the picture from that address is up to your UI. The news carousel in the [Example Project](./Example-Project.md) has an `Image Link` column for this.
:::

:::tip Need a fixed order?
**Get Row Names** returns the rows in the order of the sheet. If you need to be sure, add an `Order` column and sort by it.
:::

---

## Show a Random Loading Tip

**Goal:** A different tip every time, written by your team in a sheet.

1. Make a sheet with a `Name` (`Tip01`, `Tip02`...) and a `Text` column.
2. Create `LS_Tips`. Set `Text` to **String_Value**.
3. In your loading screen, call **Get Row Names**, pick a random one with **Random Array Item**, and read its **Text**.

Add a row to the sheet and it can show up in the game. No patch.

:::info Blueprint placeholder: BFL_GameData › Get Random Tip
Nodes to copy: **Get Live Sheet Subsystem** → **Get Sheet Data** (`LS_Tips`) → **Get Row Names** → **Random Array Item** → **Get Value** (Row = the random name, Column `Text`, Value Class `String_Value`) → **Value** → **Return Value**.
:::

---

## Teach a Column New Words

**Goal:** Your sheet says `Exists` and `Missing`, but you want true and false.

A **Boolean_Value** always uses the **Value Map**. Every text in the column gets an entry. Texts like `TRUE`, `FALSE`, `YES`, `NO`, `1`, `0`, `ON` and `OFF` start with the value you would expect. Any other word starts as the default value, and you decide what it means.

1. In the Live Sheet, set the column type to **Boolean_Value**.
2. Click **Refresh Now**, or **Update Value Map**. Every text in the column, `Exists` and `Missing` included, is added to the column's **Value Map**.
3. Open each entry and set its **Value**: tick it for `Exists`, leave it unticked for `Missing`.

![SCREENSHOT: The Value Map of a Boolean column, with Exists ticked and Missing unticked](./img/LS_RecipeValueMap.png)

The Value Map is checked **first**. Anything in it wins over the type's own reading.

:::note Numbers don't need it
Integer, Float and Vector columns are read with Unreal's own conversion, so they don't have a Value Map.
:::

---

## Read Your Own API

**Goal:** Show the offers that your own server hands out, and change them without a new build.

1. Write a **Live Sheet Refresher** in Blueprint or C++. It asks your API and turns the answer into rows. See [A Refresher of Your Own](./Extension-Points.md#a-refresher-of-your-own).
2. Make a Live Sheet, and pick your refresher in the **Refresher** dropdown. Fill in its address and key.
3. Click **Refresh Now**. The Preview shows what your API sent, as rows and columns.
4. Give the columns a type, and read them with **Get Value**, like in every other recipe.

Say your API answers with one item for every offer:

```json
[ { "id": "SummerSale", "title": "Summer Sale", "discount": 25, "active": true } ]
```

Your refresher turns it into a row named `SummerSale`:

| Name | title | discount | active |
| --- | --- | --- | --- |
| SummerSale | Summer Sale | 25 | TRUE |

Your UI and gameplay can't tell whether the rows came from a Google Sheet or from your server. You can start with a sheet and move to your API later without touching them.

---

## Refresh With a Button

**Goal:** A **Refresh** button that tells the player if it worked.

1. On the button's **On Clicked**, disable the button and call **Update Sheet** on the subsystem.
2. In its **On Updated** event, enable the button again. If **Success** is true, show *"Updated"*. If not, show *"Couldn't update"*. The old data is still in use.

:::info Blueprint placeholder: WBP_RefreshButton › On Clicked
Nodes to copy: **On Clicked** → **Set Is Enabled** (false) → **Get Live Sheet Subsystem** → **Update Sheet** (`LS_Events`) → **On Updated** → **Set Is Enabled** (true) → **Branch** on **Success** → **Set Text** ("Updated" / "Couldn't update").
:::

---

## More Ideas

- **Shop prices and sales:** a `Price` column, and a `DiscountPercent` column that an event row sets.
- **Dialogue and text:** one row per line, with the text in a **String_Value** column.
- **Spawn tables:** one row per enemy, with a **SoftObject_Value** column holding the asset path.
- **Difficulty settings:** one row per difficulty with multipliers in **Float_Value** columns.
- **Server-driven offers:** your own API hands out today's offers, one row for every offer.
- **Server settings and flags:** your backend answers with the settings that are on right now, and your game follows when they change.
