---
title: "Thrall Guard: the UI build is out"
authors: [denizhan]
tags: [Thrall Guard, Common UI, Devlog]
description: "An early UI build of Thrall Guard, made in Unreal Engine 5. No gameplay yet, but you can download it and try the menus and settings."
video: ui-build.mp4
---

I put an early UI build of Thrall Guard on itch.io. It's made in Unreal Engine 5, and there's no gameplay
yet.

**[Try Thrall Guard: UI Build on itch.io →](https://elmarath.itch.io/thrall-guard-ui)**

<!-- truncate -->

::video ./ui-build.mp4 A fast run through the UI build: the menu, the settings and key rebinding.

This is an early work-in-progress build, and right now it's only the UI. I'm putting it up as part of
my portfolio. I'll keep updating the
[itch.io page](https://elmarath.itch.io/thrall-guard-ui) as it grows. It runs on Windows.

## What you can try

- Escape menu and navigation between screens
- Settings for display, audio, game and controls
- Key rebinding, with conflict warnings and revert to default
- Automatic graphics detection based on your hardware
- Confirmation and prompt dialogs

![The display settings screen of Thrall Guard](./display-settings.png)

![A confirmation dialog asking if you are sure you want to quit](./quit-dialog.png)

## How it's made

- Unreal Engine 5 and Common UI
- A flat style built mostly from UI materials
- Reusable widgets and a shared style system
- A modular, data-driven settings system I built as my own plugin

## What's next

- Main menu with developer updates
- Inventory and HUD
- More polish on the existing screens
- Gameplay
