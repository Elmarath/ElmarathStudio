---
sidebar_position: 3
---

# Core Concepts

The [Quick Start](./Quick-Start.md) showed *what to click*. This page explains *what is going on*. Read it once and most of the plugin becomes predictable.

## Registries, Sections and Settings

A **Registry** is a Data Asset that describes one page of your menu. It holds **Sections**, and sections hold **Settings**.

```text
DA_Settings_Display              ← Registry (one page, or one tab)
├── Display                      ← Section
│   ├── Fullscreen Mode          ← Choice Setting
│   ├── Screen Resolution        ← Choice Setting (custom child)
│   ├── VSync                    ← Toggle Setting
│   └── Resolution Scale         ← Slider Setting
└── Quality
    ├── Auto Detect              ← Action Setting
    ├── Overall Quality          ← Preset Setting
    └── Shadow Quality           ← Choice Setting
```

The order in the asset is the order on screen.

When you save a registry, the editor checks it: empty or duplicate Setting Names, presets that point at settings or values that don't exist, and widget overrides that don't exist are all reported then, not when a player opens the menu.

![A registry asset in the editor, with a Display section containing choice, toggle and slider settings](./img/M03_RegistryAsset.png)

---

## The Kinds of Setting

A setting's **kind** is its class. It decides what values make sense, and which row widget draws it.

| Kind | For | Example value | Good to know |
| --- | --- | --- | --- |
| **Toggle** | On or off | `"true"` | `"1"` and `"true"` count as the same value. |
| **Choice** | One option from a list | `"2"` | Options are typed into the asset, or built at runtime by overriding **Get Options**. |
| **Slider** | A number in a range | `"0.75"` | Values are clamped to Minimum and Maximum and snapped to Step. |
| **Preset** | Setting several others at once | `"High"` | Stores nothing. Its value is *whichever preset the other settings currently match*. |
| **Action** | A button | *(none)* | Runs immediately. For things like *Run Benchmark* or *Reset Key Bindings*. |

Need something else, like a key binding or a color picker? Make a Blueprint child of **Modular Setting** and it becomes a new kind.

---

## Getter/Setters

A setting knows *that* it has a value. Its **Getter/Setter** knows *where* that value is.

- **Get Value** returns what is in use right now.
- **Set Value** puts a new value into use, and saves it if it should be remembered.
- **On Changes Applied** (optional) runs once after an apply, for work you want to do once and not per setting.
- **On Other Setting Changed** (optional) lets this setting react when another one on the page changes.

Variables you mark *Instance Editable* show up on the setting in the registry, so one Blueprint can serve many settings. A single `BPGS_ConsoleVariable` with a *Variable Name* field can power a dozen options.

---

## The Life of a Value

This is the most important idea in the plugin. A setting can hold **two** values:

- the **saved value**: what the game is using now, read through the getter
- the **unapplied value**: what the player picked, but hasn't confirmed

```mermaid
stateDiagram-v2
    direction LR
    Clean: Clean<br/>shows the saved value
    Dirty: Dirty<br/>shows the player's pick
    [*] --> Clean
    Clean --> Dirty: player picks a new value
    Dirty --> Clean: Apply (setter runs)
    Dirty --> Clean: Discard (nothing is written)
    Dirty --> Clean: player picks the saved value again
    Dirty --> Dirty: player picks another value
```

So there are three questions you can ask a setting:

| Node | Answer |
| --- | --- |
| **Get Value** | What should the menu show? (the unapplied value if there is one, otherwise the saved one) |
| **Get Saved Value** | What is the game actually using? |
| **Is Dirty** | Are those two different? |

Note the third arrow back to *Clean*. If the player changes Low to High and back to Low, there is nothing to apply, and the Apply button can grey itself out again.

![Placeholder for a video of changing values, switching tabs and discarding](./img/M10_ApplyDiscard.png)

:::tip Apply Immediately
Some settings should take effect while the player drags them, like a volume slider. Check **Apply Immediately** on the setting and it skips the waiting step: every change goes straight to the setter.
:::

---

## Working Copies

The registry asset in your Content Browser is never modified at runtime. When you call **Set Registry**, the List View makes its own **copy** of the asset and works on that.

This is why:

- unapplied changes survive switching tabs (each page keeps its copy)
- **Apply Changes** and **Discard Changes** work on every page the list has shown
- closing a menu can never leave half-edited state inside your asset

To reach the live settings from your own code, use the List View's **Get Registry** or **Find Setting**, not the asset.

---

## Edit States

Every setting is in one of three states:

| State | The player sees |
| --- | --- |
| **Editable** | A normal row. |
| **Disabled** | The row, greyed out, with a reason you provide. |
| **Hidden** | No row at all. |

You control this with **Edit Conditions**: small Blueprints with one function, *"given this setting, what state should it be in?"*. They are asked again whenever a value changes. If a setting has several conditions, **the strictest answer wins**.

If a setting becomes disabled or hidden while it has an unapplied value, that value is dropped. A player can never apply a change to something they can no longer see or touch.

---

## Fragments

Sooner or later a row needs data the plugin has never heard of: a description, a preview image, a *"requires restart"* flag.

A **Fragment** is a Blueprint with whatever variables you like. Add it to a setting, a section or a registry, and read it in your UI with **Find Fragment**. The plugin gives fragments no meaning at all, which is exactly the point.

---

## Who Tells Whom

```mermaid
sequenceDiagram
    participant P as Player
    participant W as Row widget
    participant S as Setting
    participant R as Registry copy
    participant G as Getter/Setter

    P->>W: clicks "High"
    W->>S: Set Value("2")
    S->>R: store as unapplied
    R->>R: re-ask edit conditions
    R->>G: On Other Setting Changed (to the other settings)
    R-->>W: On Setting Value Changed("2")
    P->>W: clicks Apply
    R->>G: Set Value("2")
    R->>G: On Changes Applied
```

Data flows one way: widgets **ask** for changes, and **are told** about results. A row never decides on its own what it shows.

:::note Changes that cause changes
A change can cause another change, like the resolution following the fullscreen mode. To stop two settings from changing each other forever, the chain is cut off at a depth of 8, and a warning is written to `LogModularGameSettings`.
:::
