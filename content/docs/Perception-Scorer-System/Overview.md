---
sidebar_position: 1
---

# Overview

<!-- TODO: add ::plugin-links and the showcase video once the plugin is released. -->

:::note Work in progress
These docs only cover the basics for now. Full documentation is coming later.
:::

**Perception Scorer System** gives a score to every actor your AI knows about through **AI Perception**, and tells you which one has the highest score.

Instead of "attack the closest enemy", your AI can weigh many things together: how close an actor is, how much damage it dealt, whether it is a healer, and anything else you can describe as a number.

---

### ⭐ Key Benefits

- **Built on AI Perception:** actors are added and removed as the AI perceives and forgets them.
- **Modular scoring:** every reason to care about an actor is its own *Score Type* asset.
- **Weights:** decide how much each score type counts towards the total score.
- **Highest scored actor:** an event fires when another actor takes the lead, so your AI can switch targets.
- **No flickering targets:** a switch margin keeps the current target until another one is clearly better.
- **Extend in Blueprint:** write your own score deciders, weights, filters and attitude deciders.
- **Debug view:** one console command shows every AI's scores above its pawn.

---

## Key Concepts

| Concept | What it is |
| --- | --- |
| **Perception Scorer** | The `TGPerceptionScorer` component. Add it to an AI controller that has an AI Perception component. |
| **Scored Entity** | One perceived actor with its team attitude, its score per score type and its total score. |
| **Score Type** | A data asset for one reason to score an actor, for example *Distance* or *Damage Taken*. |
| **Score Decider** | The rule inside a score type that updates its score over time. |
| **Score Weight** | The multiplier of a score type's score in the total score. |
| **Entity Filter** | Decides which perceived actors are scored at all, for example to leave out dead ones. |
| **Team Attitude Decider** | Decides whether an actor is Friendly, Neutral or Hostile. |

The total score of an actor is the sum of its scores, each multiplied by the weight of its score type:

```
Total Score = Score A × Weight A + Score B × Weight B + ...
```

---

## Setup

1. Enable the **Perception Scorer System** plugin. It needs the **Modular Gameplay** plugin, which is enabled with it.
2. Open your AI controller and make sure it has an **AI Perception** component.
3. Add the **TG Perception Scorer** component to the same AI controller.
4. Create your score types: right click in the Content Browser, **Miscellaneous → Data Asset**, and pick **Perception Score Type**.
5. Add the score types every actor should have to **Always Granted Perception Score Types** on the component.

The component finds the AI Perception component on begin play and starts updating the scores.

### Component Settings

| Setting | What it does |
| --- | --- |
| **Perception Score Update Interval** | Seconds between score updates. Default 0.5. |
| **Pending Score Lifetime** | How long a score added for a not yet perceived actor is kept. 0 ignores such scores. |
| **Always Granted Perception Score Types** | Score types every scored entity has. They cannot be removed. |
| **Entity Filter** | Optional. When empty, every perceived actor is scored. |
| **Team Attitude Decider** | Optional. When empty, the AI controller's *Get Team Attitude Towards* is used. |
| **Filter Highest Scored Entity By Attitude** | Only consider one attitude (for example Hostile) for the highest scored actor. |
| **Highest Score Switch Margin** | How much higher another score must be to take the lead. 0.1 means 10% higher. |

---

## Score Types

A score type has a **Name**, an optional **Score Decider** and an optional **Weight**.

- Without a score decider, the score keeps whatever value was added.
- Without a weight, the weight is 1.

### Ready-made Score Deciders

| Decider | What it does |
| --- | --- |
| **Distance Score Decider** | Scores an actor by its distance to the AI's pawn, blending from *Score At Min Distance* to *Score At Max Distance*. Replaces the score on every update. |
| **Decay Score Decider** | Moves the score towards zero by *Decay Per Second*. Can remove the score type once it reaches zero. Good for damage that is forgotten slowly. |

### Ready-made Weights

| Weight | What it does |
| --- | --- |
| **Static Weight** | The same fixed weight for every AI. |
| **Multiple Weights Multiplier** | Multiplies several weights with each other. |

### Ready-made Entity Filters

| Filter | What it does |
| --- | --- |
| **Multiple Entity Filters** | An actor is only scored when it passes every filter in the list. |

:::note Keep them stateless
One decider, weight or filter instance lives in an asset and is shared by every AI. Only read values in them; don't store state.
:::

---

## Using It in Blueprint

### Adding Scores

Call **Add Score** with an actor, a score type and a value, for example when the AI's pawn takes damage:

- The value is **added** to the actor's current score of that type.
- If the actor is not perceived yet, the score is kept for *Pending Score Lifetime* and applied once it is.
- **Remove Score** removes a score type from an actor. Always granted types cannot be removed.

### Reading Scores

| Function | What it returns |
| --- | --- |
| **Get Highest Scored Entity** | The entity with the highest total score, optionally filtered by attitude. |
| **Get Scorable Entities** | Every scored entity, optionally filtered by attitude. |

### Events

| Event | When it fires |
| --- | --- |
| **On Highest Scored Entity Changed** | Another actor took the lead. Either actor can be empty. |
| **On Perception Scores Updated** | After every update, once all scores are calculated. |
| **On Scored Entity Added** | An actor got an entry. |
| **On Scored Entity Removed** | An actor lost its entry. The actor is empty when it was destroyed. |

A typical AI binds **On Highest Scored Entity Changed** and sets its target, for example a Blackboard key.

---

## Extending in Blueprint

Create a Blueprint class from any of these and override its function:

| Base class | Function to override |
| --- | --- |
| **Perception Scorer Score Decider** | *Set Score*: return the new score. Set *Remove Score* to drop the score type. |
| **Perception Scorer Score Weight** | *Get Weight*: return the multiplier. |
| **Perception Scorer Entity Filter** | *Can Score Actor*: return false to leave the actor out. |
| **Perception Scorer Team Attitude Decider** | *Get Team Attitude*: return Friendly, Neutral or Hostile. |

---

## Debugging

Run this console command in Play In Editor:

```
PerceptionScorer.Debug 1
```

Every AI with a perception scorer shows a box above its pawn with its scored entities, their attitude, each score with its weight, and the total. The highest scored actor is marked with `>`.

Turn it off with `PerceptionScorer.Debug 0`.
