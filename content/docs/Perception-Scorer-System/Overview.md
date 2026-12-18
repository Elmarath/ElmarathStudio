---
sidebar_position: 1
---

# Overview

<!-- TODO: add ::plugin-links and the showcase video once the plugin is released. -->

:::note Work in progress
These docs only cover the basics for now. Full documentation is coming later.
:::

**Perception Scorer System** gives a score to every actor your AI knows about through **AI Perception**, and tells you which one has the highest score.

Instead of "attack the closest enemy", your AI can weigh many things together: how close an actor is, how much damage it dealt, whether it is winding up an attack, and anything else you can describe as a number.

![An AI scoring the actors it perceives: two hostile soldiers, a friendly one and a dropped weapon, each with its own score](./img/T_PerceptionScorerBackground.webp)

*AI-generated concept image of a use case. Not in-game footage.*

---

### ⭐ Key Benefits

- **Built on AI Perception:** actors are added and removed as the AI perceives and forgets them.
- **Modular scoring:** every reason to care about an actor is its own *Score Type* asset.
- **Weights:** decide how much each score type counts towards the total score.
- **Negative scores:** make an actor less interesting, for example while it is blocking.
- **One asset per AI type:** a *System Info* asset holds every setting, so a melee, ranged or coward AI each get their own.
- **React to events:** *Score Listeners* turn what happens to the AI, like damage, into scores. *Entity Listeners* do the same for each scored actor, like an enemy winding up an attack.
- **Highest scored actor:** events fire when another actor takes the lead, overall and for each team attitude.
- **No flickering targets:** a switch margin keeps the current target until another one is clearly better.
- **Extend in Blueprint:** write your own score deciders, weights, filters, attitude deciders and listeners.
- **Debug view:** one console command shows every AI's scores above its pawn.

---

## Key Concepts

| Concept | What it is |
| --- | --- |
| **Perception Scorer System** | The component (`UPerceptionScorerSystem`). Add it to an AI controller that has an AI Perception component. |
| **System Info** | A data asset with all the component's settings. Make one per type of AI. |
| **Scored Entity** | One perceived actor with its team attitude, its score per score type and its total score. |
| **Score Type** | A data asset for one reason to score an actor, for example *Distance* or *Damage Taken*. |
| **Score Decider** | The rule inside a score type that updates its score over time. |
| **Score Weight** | The multiplier of a score type's score in the total score. |
| **Entity Filter** | Decides which perceived actors are scored at all, for example to leave out friendly ones. |
| **Team Attitude Decider** | Decides whether an actor is Friendly, Neutral or Hostile. |
| **Score Listener** | Listens to events of the AI itself or the world and turns them into scores. Every AI has its own copy. |
| **Entity Listener** | Listens to events of one scored actor and turns them into scores. Every scored actor gets its own copy. |

The total score of an actor is the sum of its scores, each multiplied by the weight of its score type:

```
Total Score = Score A × Weight A + Score B × Weight B + ...
```

Scores and totals can be negative.

---

## Use Cases

A few ways to set the plugin up. Each one is a System Info with a handful of score types; the names in *italics* are score types you create.

### Melee Fighter: Hit What Hits You

A melee AI should fight the closest enemy, but turn on whoever is hurting it.

| Score type | Decider | Weight | Why |
| --- | --- | --- | --- |
| *Distance* | Distance Score Decider, 1 close to 0 far | 1 | Prefers enemies within reach. |
| *Damage Taken* | Decay Score Decider, slow decay | 0.05 | Added by a damage [score listener](#score-listeners) with the damage amount. |
| *Incoming Attack* | Decay Score Decider, fast decay | 2 | Added by an [entity listener](#entity-listeners) when an enemy winds up an attack, so the AI turns to face it. |

Use a **Team Attitude Entity Filter** with only *Score Hostile*, and a **Highest Score Switch Margin** of 0.2, so the AI doesn't spin between two enemies with almost the same score. Set the target from **On Highest Scored Entity By Attitude Changed**.

### Ranged Shooter: Keep Line of Sight

A ranged AI should shoot what it can see, and not care much how far away it is.

| Score type | Decider | Weight | Why |
| --- | --- | --- | --- |
| *Sensed By* | Sense Score Decider, Sight 3, Hearing 1 | 1 | Visible enemies win over heard ones. |
| *Last Seen* | Stimulus Age Score Decider, Sight only, Max Age 5 | 1 | An enemy that just ducked behind cover stays interesting for a few seconds. |
| *Distance* | Distance Score Decider | 0.2 | Only breaks ties. |

### Threat and Aggro

A boss or tank-style enemy builds threat for each player and attacks the one with the most, like the aggro tables of many RPGs.

| Score type | Decider | Weight | Why |
| --- | --- | --- | --- |
| *Threat* | Decay Score Decider, very slow decay | 1 | Damage, taunts and heals on allies all call **Add Score**, each with its own amount. |
| *Taunted* | Decay Score Decider, fast decay, removes itself at zero | 10 | A taunt adds a big score that wears off in a few seconds. |

Set **Highest Score Switch Margin** to 0.1, so a player has to build 10% more threat than the current target before the boss turns.

### Blocking and Weak Spots

Negative scores make an actor *less* interesting. An entity listener on each enemy adds a negative *Blocking* score while the enemy blocks and removes it when it stops, so the AI looks for an opening on someone else. The same works the other way: a positive *Stunned* or *Low Health* score makes the AI go for the kill.

### Support: Pick Who Needs Help

Scoring isn't only for enemies. A healer uses a **Team Attitude Entity Filter** with only *Score Friendly*, and a *Missing Health* score type with your own [score decider](#extending-in-blueprint) that reads the ally's health. **Get Highest Scored Entity** with the Friendly filter returns the ally to heal next.

### Changing Behavior Mid-Fight

Make a second System Info, for example a *Coward* one that scores enemies only by distance and damage taken. When the AI's health drops low, call **Apply System Info** with it, and use the highest scored hostile as the enemy to run from. To change only one thing, like adding a *Revenge* score type after an ally dies, call **Add Always Granted Score Type** instead; nothing restarts.

---

## Setup

1. Enable the **Perception Scorer System** plugin. It needs the **Modular Gameplay** plugin, which is enabled with it.
2. Open your AI controller and make sure it has an **AI Perception** component.
3. Add the **Perception Scorer System** component to the same AI controller.
4. Create your score types: right click in the Content Browser, **Miscellaneous → Data Asset**, and pick **Perception Score Type**.
5. Create a **System Info** the same way: **Miscellaneous → Data Asset**, and pick **Perception Scorer System Info**.
6. In the System Info, add the score types every actor should have to **Always Granted Perception Score Types**, and fill in the other [settings](#system-info-settings).
7. On the component, pick your asset as **System Info**.

The component reads its System Info on begin play, finds the AI Perception component and starts updating the scores. It runs on the server only, like the AI controller.

:::tip One System Info per type of AI
Make a System Info for each kind of AI, for example melee, ranged, support or coward, and give each AI controller the one it needs. AIs that share an asset share its settings.
:::

### System Info Settings

**System Info** is the only setting on the component. Without one, the defaults below are used. To change settings at runtime, see [Changing Settings at Runtime](#changing-settings-at-runtime).

| Setting | What it does |
| --- | --- |
| **Perception Score Update Interval** | Seconds between score updates. Default 0.5. |
| **Pending Score Lifetime** | How long a score added for a not yet perceived actor is kept. Default 0.5; 0 ignores such scores. AI Perception takes a few frames to notice an actor, for example one that just hit the AI from behind; this keeps its score until then. |
| **Always Granted Perception Score Types** | Score types every scored entity has, for example *Distance*. They cannot be removed from an entity, but the list can be changed at runtime. |
| **Entity Filter** | Optional. When empty, every perceived actor is scored. |
| **Team Attitude Decider** | Optional. When empty, the AI controller's *Get Team Attitude Towards* is used. |
| **Score Listeners** | Optional. Turn events of the AI or the world into scores. See [Score Listeners](#score-listeners). |
| **Entity Listeners** | Optional. Turn events of each scored actor into scores. See [Entity Listeners](#entity-listeners). |
| **Highest Score Switch Margin** | How much higher another score must be to take the lead, overall and within each team attitude. 0.1 means 10% higher. Default 0: any higher score takes the lead. |

---

## Score Types

A score type has a **Name**, an optional **Score Decider** and an optional **Weight**.

- Without a score decider, the score keeps whatever value was added.
- Without a weight, the weight is 1.

### Ready-made Score Deciders

| Decider | What it does |
| --- | --- |
| **Distance Score Decider** | Scores an actor by its distance to the AI's pawn, blending from *Score At Min Distance* to *Score At Max Distance*. Replaces the score on every update. |
| **Decay Score Decider** | Moves the score towards zero by *Decay Per Second*, from above or from below. Can remove the score type once it reaches zero. Good for damage that is forgotten slowly. |
| **Sense Score Decider** | Scores an actor by the senses that sense it right now, using *Sense Scores* (by default Sight 3, Damage 2, Hearing 1). The highest one wins; *Score When Not Sensed* is used otherwise. Replaces the score on every update. |
| **Stimulus Age Score Decider** | Scores an actor by how long ago it was last sensed, blending from *Score At Zero Age* to *Score At Max Age* over *Max Age* seconds. *Senses* limits which senses count. Replaces the score on every update. |

:::note Sight and stimulus age
Sight only reports changes, so its stimulus keeps aging while an actor stays in view. Senses in *Fresh While Sensed Senses* (Sight by default) count as age 0 while they still sense the actor.
:::

### Ready-made Weights

| Weight | What it does |
| --- | --- |
| **Static Weight** | The same fixed weight for every AI. |
| **Multiple Weights Multiplier** | Multiplies several weights with each other. |

### Ready-made Entity Filters

| Filter | What it does |
| --- | --- |
| **Team Attitude Entity Filter** | Only scores actors of the chosen attitudes: *Score Friendly*, *Score Neutral*, *Score Hostile* (only Hostile by default). Uses the component's Team Attitude Decider, or else the AI controller, so it matches the attitude of the scored entities. |
| **Multiple Entity Filters** | An actor is only scored when it passes every filter in the list. |

:::note Keep them stateless
One decider, weight, filter or team attitude decider instance lives in an asset and is shared by every AI that uses it. Only read values in them; don't store state. Listeners are the exception: every AI has its own copy of each score listener, and every scored actor its own copy of each entity listener.
:::

---

## Using It in Blueprint

### Adding Scores

Call **Add Score** with an actor, a score type and a value, for example when the AI's pawn takes damage:

- The value is **added** to the actor's current score of that type. It can be negative.
- If the actor is not perceived yet, the score is kept for *Pending Score Lifetime* and applied once it is.
- **Remove Score** removes a score type from an actor. Always granted types cannot be removed.

### Changing Settings at Runtime

Every setting of the System Info can be changed while the game runs, for example when an AI gets scared and should start scoring differently. These run on the server only and never change the asset itself.

**Apply System Info** swaps all settings at once to another asset. The component restarts: every entry is dropped (*On Scored Entity Removed* fires for each), the listeners stop, the new settings are applied, and everything starts again.

To change one setting without a restart, use its setter. Each has a matching getter.

| Function | What it does |
| --- | --- |
| **Set Perception Score Update Interval** | At least 1/60 of a second. Restarts the update timer. |
| **Set Pending Score Lifetime** | Scores already waiting keep their old lifetime. |
| **Set Always Granted Score Types** | Replaces the list: removed types are dropped from the entities, new ones are granted, starting at 0. |
| **Set Entity Filter** | The current entries are checked against the new filter at once. Empty scores every perceived actor. |
| **Set Team Attitude Decider** | Attitudes are evaluated again on the next update. Empty uses the AI controller. |
| **Set Score Listeners** | Stops the current score listeners and starts copies of the new ones. They hear about the current entries through *On Entity Added*. |
| **Set Entity Listeners** | Stops every entity listener copy and starts copies of the new ones for the current entries. |
| **Set Highest Score Switch Margin** | Used from the next check of the highest scored actor. |

To change one always granted type instead of the whole list:

| Function | What it does |
| --- | --- |
| **Add Always Granted Score Type** | Gives the type to every scored entity, the current ones included, starting at 0. An entity that already has a score of this type keeps it. |
| **Remove Always Granted Score Type** | Stops granting the type. With *Remove From Entities* (on by default) the current entities lose it; otherwise they keep it as a normal score. |
| **Get Always Granted Score Types** | The current list. |

### Reading Scores

| Function | What it returns |
| --- | --- |
| **Get Highest Scored Entity** | The entity with the highest total score, optionally filtered by attitude. With a filter, the switch margin is measured against that attitude's own leader. |
| **Get Scorable Entities** | Every scored entity, optionally filtered by attitude. |
| **Is Actor Scored** | Whether the actor has a scored entry. |
| **Get Team Attitude Towards Actor** | The attitude towards the actor, from the Team Attitude Decider or else the AI controller. |

### Events

| Event | When it fires |
| --- | --- |
| **On Highest Scored Entity Changed** | Another actor took the lead among all entities. Either actor can be empty. |
| **On Highest Scored Entity By Attitude Changed** | Another actor took the lead among the entities of one attitude. Fires separately for Friendly, Neutral and Hostile, with the attitude, the new and the previous actor. |
| **On Perception Scores Updated** | After every update, once all scores are calculated. |
| **On Scored Entity Added** | An actor got an entry. |
| **On Scored Entity Removed** | An actor lost its entry. The actor is empty when it was destroyed. |

A typical AI binds **On Highest Scored Entity By Attitude Changed** and sets its target when the Hostile leader changes, for example in a Blackboard key.

---

## Score Listeners

Score deciders update scores on every timer update. Listeners react the moment something happens instead: damage taken, an enemy winding up an attack, an enemy starting to block.

The plugin doesn't know how your game reports these events, so you write the listeners and bind them to whatever your game uses. There are two kinds:

| Listener | Listens to | Copies |
| --- | --- | --- |
| **Score Listener** | The AI itself or the world, for example the AI's pawn taking damage. | One per AI. |
| **Entity Listener** | One scored actor, for example that enemy winding up an attack. See [Entity Listeners](#entity-listeners). | One per scored actor. |

A **score listener** is a class you derive from **Perception Scorer Score Listener**. Add your listeners to **Score Listeners** in the System Info. Every AI gets its own copy, so a listener can keep its bindings. Bind to the controlled pawn in **On Pawn Changed**, for example to its damage events.

:::tip Listening to each scored actor
A score listener also hears **On Entity Added** and **On Entity Removed**, but then has to keep track of every actor itself. An [entity listener](#entity-listeners) is simpler: it always knows its one actor.
:::

### Events

| Event | When it is called |
| --- | --- |
| **On Initialize** | The component starts, before the first entities are added. |
| **On Deinitialize** | The component stops. Unbind everything here; *On Entity Removed* is not called for the remaining entities. |
| **On Pawn Changed** | The AI controller possesses another pawn, and once at start if it already has one. Either pawn can be empty. |
| **On Entity Added** | An actor got a scored entry. |
| **On Entity Removed** | An actor lost its entry. The actor is empty when it was destroyed. |

### Helpers

| Function | What it does |
| --- | --- |
| **Get Scorer**, **Get Owner AI Controller**, **Get Controlled Pawn** | Quick access to the AI. |
| **Resolve Scored Actor** | Finds the actor a score belongs to: the actor itself when it is scored, a controller's pawn, or the instigator or owner of a weapon or projectile. |
| **Add Score**, **Remove Score** | Like the component's, but resolve the actor first, so you can pass a damage instigator or causer directly. |
| **Report Damage To Perception** | Reports the damage as an AI Perception damage stimulus, so an attacker the AI didn't perceive yet becomes perceived. Needs a Damage sense on the AI Perception component. |

For example, a damage listener binds to the pawn's damage event in *On Pawn Changed*. When the pawn is hit, it calls **Add Score** with the attacker, a *Damage Taken* score type with a slow **Decay Score Decider**, and the damage amount, then **Report Damage To Perception** so an attacker from behind is noticed too.

---

## Entity Listeners

An **entity listener** watches one scored actor and turns what it does into scores. Use it for anything about that actor that matters to the AI: an enemy winding up an attack, casting a spell, starting to block.

Derive a class from **Perception Scorer Entity Listener** and add it to **Entity Listeners** in the System Info. The one in the asset is a template: when an actor gets a scored entry, it gets its own copy, which lives as long as the entry. So the copy always knows its actor, also inside the callbacks of async nodes, and can keep state about it.

### Events

| Event | When it is called |
| --- | --- |
| **On Start Listening** | The actor got its scored entry. Bind to the actor's events here. |
| **On Stop Listening** | The actor lost its entry, or the component stopped. Unbind everything here. The actor is empty when it was destroyed, and scores can no longer be added. |
| **On Pawn Changed** | The AI controller possesses another pawn, and right after *On Start Listening* if it already has one. Either pawn can be empty. |

### Helpers

| Function | What it does |
| --- | --- |
| **Get Target Actor** | The scored actor this copy listens to. |
| **Get Scorer**, **Get Owner AI Controller**, **Get Controlled Pawn** | Quick access to the AI. |
| **Add Score**, **Remove Score** | Add to or remove a score of the target actor. No actor to pass. Does nothing once the listener has stopped. |

For example, an attack windup listener binds to the enemy's *On Attack Windup* event in **On Start Listening**. When the enemy winds up, it calls **Add Score** with an *Incoming Attack* score type that decays quickly, so the AI turns to face the enemy that is about to hit it.

---

## Extending in Blueprint

Create a Blueprint class from any of these and override its function:

| Base class | Function to override |
| --- | --- |
| **Perception Scorer Score Decider** | *Set Score*: return the new score. Set *Remove Score* to drop the score type. |
| **Perception Scorer Score Weight** | *Get Weight*: return the multiplier. |
| **Perception Scorer Entity Filter** | *Can Score Actor*: return false to leave the actor out. |
| **Perception Scorer Team Attitude Decider** | *Get Team Attitude*: return Friendly, Neutral or Hostile. |
| **Perception Scorer Score Listener** | Its [events](#score-listeners): bind to your game's events and call *Add Score*. |
| **Perception Scorer Entity Listener** | Its [events](#entity-listeners): bind to the target actor's events and call *Add Score*. |

---

## Debugging

Run this console command in Play In Editor:

```
PerceptionScorer.Debug 1
```

Every AI with a Perception Scorer System component shows a box above its pawn with its scored entities, their attitude, each score with its weight, and the total. The highest scored actor is marked with `>`.

Turn it off with `PerceptionScorer.Debug 0`.

Unreal's **Gameplay Debugger** is separate: open it with `EnableGDT` or the **'** key. It shows one AI in detail, including what its AI Perception senses. The two work well together: the Gameplay Debugger shows what the AI perceives, and the debug view shows how it scores it.
