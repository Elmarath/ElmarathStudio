---
sidebar_position: 8
---

# Example Project

Open a finished demo and take it apart. The Live Sheets museum in the Elmarath Museum has four ready-made Live Sheets and a news carousel that reads one of them.

![The Live Sheet Updates tab of the demo panel in the Elmarath Museum, showing one card of the plugin list](./img/LS_ExampleProject.webp)

The example lives in the **Elmarath Museum**, an Unreal Engine project with one small demo level for each Elmarath plugin.

---

## Get It

1. Download the project from [github.com/Elmarath/ElmarathMuseum](https://github.com/Elmarath/ElmarathMuseum) and open `ElmarathMuseum.uproject` with **Unreal Engine 5.9**. It is a Blueprint project, so you don't need a compiler.
2. Install **Live Sheets** into your engine, or copy it into the project's `Plugins` folder. The paid plugins are not part of the project.
3. Open **Edit → Plugins**, search for `_GF_MUS_LiveSheet`, turn it on, and restart the editor.
4. Open the startup level and press **Play**. Walk into the gate and pick **Live Sheets** in the museum list. **Open Level** opens the demo.

:::warning Only turn on museums you own
A museum needs the plugin it shows. If you turn one on without its plugin, the editor shows an error when it loads. Turn the museum off again, or install the plugin, and restart. Read more about how it works in the [project's README](https://github.com/Elmarath/ElmarathMuseum#readme).
:::

:::note The demos can use the internet
They can refresh from the web. Without internet they use the rows saved in their Live Sheet assets.
:::

---

## What It Showcases

The museum holds four Live Sheets. Together they cover both data sources and the most useful column types.

| Live Sheet | Data source | Column types | Explained in |
| --- | --- | --- | --- |
| `LS_Weapons` | JSON URL | **Integer_Value** and **Float_Value** | [Recipes](./Recipes.md#tune-weapon-stats-without-a-build) |
| `LS_Events` | JSON URL | **Boolean_Value**, **Color_Value** and **Integer_Value** | [Recipes](./Recipes.md#show-a-live-event-banner) |
| `LS_Quests` | JSON URL | **GameplayTag_Value** and **GameplayTagList_Value** | [Recipes](./Recipes.md#quest-requirements-with-gameplay-tags) |
| `LS_PluginList` | Google Sheet | **String_Value** and **Float_Value** | [Recipes](./Recipes.md#build-a-news-list-from-a-google-sheet) |

The three JSON Live Sheets read the sample files we host. Open them in your browser to see what a JSON source looks like:

- `https://elmarath.com/live-sheets/weapons.json`
- `https://elmarath.com/live-sheets/events.json`
- `https://elmarath.com/live-sheets/quests.json`

`LS_PluginList` reads a Google Sheet with one row for every Elmarath plugin: its name, version, category, Fab link, documentation link, description and picture link.

The **Live Plugin News** carousel in the demo level shows `LS_PluginList`: one slide for every row.

---

## How to Read It

A suggested path, about fifteen minutes:

1. **Play first.** Open the demo level and look at the news carousel.
2. **Open `LS_PluginList`.** Look at the refresher, the **Columns** and the **Preview**. Compare them with the slides you saw.
3. **Open `LS_Weapons`**, a smaller one. It is the same table you made in the [Quick Start](./Quick-Start.md).
4. **Click Refresh Now** on one of them and watch the notification. It is what you did in the [Quick Start](./Quick-Start.md#3-refresh-in-the-editor).
5. **Read the carousel.** `WBP_Carousel_LivePluginNews` loops over every row of the sheet and builds one slide for each. It is the pattern of the [news list recipe](./Recipes.md#build-a-news-list-from-a-google-sheet).

:::info Blueprint placeholder: WBP_Carousel_LivePluginNews › Event Construct
Nodes to copy: the part of the graph that goes from **Get Game Instance Subsystem** (class Live Sheet Subsystem), through **Update Sheet** and **Get Sheet Data** (`LS_PluginList`) and **Get Row Names**, into the **For Each Loop** that reads every column with **Get Value** (text columns as `String_Value`, `Version` as `Float_Value`), fills the slide's view model and adds one slide to the carousel.
:::

---

## How the Assets Are Named

| Name | What it is |
| --- | --- |
| `LS_Weapons`, `LS_Events`, `LS_Quests` | Live Sheets that read a JSON URL |
| `LS_PluginList` | A Live Sheet that reads a Google Sheet |
| `WBP_Carousel_LivePluginNews` | The news carousel |
| `WBP_PluginNews_Slide` and `VM_PluginNews` | One slide of the carousel, and the data it shows |
| `WBP_Demo_Weapons`, `WBP_Demo_Events`, `WBP_Demo_Quests` | The demo widgets for the three JSON Live Sheets |
| `Lvl_GYM_LiveSheets` | The demo level |

The Gameplay Tags that `LS_Quests` uses (`Quest.Key.Bronze`, `Reward.Gold` and so on) are added by the museum plugin itself, in its `Config/Tags` folder.

---

## What to Try

- Open `LS_Weapons`, change a column's type and look at how the **Preview** changes.
- Point `LS_Weapons` at your own JSON file or Google Sheet and click **Refresh Now**.
- Copy the news carousel into your own project, and replace its Live Sheet with yours.
