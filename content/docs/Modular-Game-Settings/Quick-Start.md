---
sidebar_position: 2
---

# Quick Start

Let's build a working settings menu with one setting in it: a **VSync** toggle. It takes about ten minutes, needs no C++, and touches every piece of the plugin once. After this, every other setting is more of the same.

## Before You Start

1. Copy the plugin into your project's `Plugins/` folder.
2. Open your project and go to **Edit → Plugins**. Enable **Modular Game Settings** and **CommonUI**.
3. Restart the editor.

:::tip Three words you'll see a lot
- A **Blueprint class** is visual code: nodes connected with wires.
- A **Data Asset** is a file that only holds data, edited like a form.
- A **Widget Blueprint** is a piece of UI, designed in the UMG editor.
:::

---

## 1. Tell the Plugin Where the Value Lives

VSync is stored in Unreal's built-in *Game User Settings*. We need something that can read it and write it: a **Getter/Setter**.

1. In the Content Browser, right click → **Blueprint Class**.
2. Search for **Modular Setting Getter Setter**, pick it as the parent, and name the asset `BPGS_VSync`.
3. Override **Get Value**:
   - `Get Game User Settings` → `Is VSync Enabled` → return `"true"` or `"false"`.
4. Override **Set Value**:
   - `Get Game User Settings` → `Set VSync Enabled`, with `Value == "true"`.
   - Then call `Apply Settings`, which also saves the value to disk.
5. Compile and save.

This is the whole `BPGS_VSync` from the [Elmarath Museum](./Example-Project.md), as the real nodes. Drag to move around, scroll to zoom.

```blueprint
Begin Object Class=/Script/BlueprintGraph.K2Node_Event Name="K2Node_Event_0" ExportPath="/Script/BlueprintGraph.K2Node_Event'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_Event_0'"
   EventReference=(MemberParent="/Script/CoreUObject.Class'/Script/ModularGameSettings.ModularSettingGetterSetter'",MemberName="SetValue")
   bOverrideFunction=True
   NodeGuid=6271E52F443E6FB4CB6F94A359777BE4
   CustomProperties Pin (PinId=A2C93455401E1CF66A3DBC801D2D7A51,PinName="OutputDelegate",Direction="EGPD_Output",PinType.PinCategory="delegate",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(MemberParent="/Script/CoreUObject.Class'/Script/ModularGameSettings.ModularSettingGetterSetter'",MemberName="SetValue"),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=56DB19A743E2D3B6D4A77FA01D512678,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_0 2CA1FC29441726AD51D64FBF82A70352,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4B1858BB438211BE02A300AF059EDD81,PinName="Value",PinToolTip="Value\nString",Direction="EGPD_Output",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_1 BD0B15634DA99B81004B19B038F845F4,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_0" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_0'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",MemberName="GetGameUserSettings")
   NodePosX=282
   NodePosY=28
   NodeGuid=100D91CB421FC126CDC9929EC40B1618
   CustomProperties Pin (PinId=2CA1FC29441726AD51D64FBF82A70352,PinName="execute",PinToolTip="\nExec",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_Event_0 56DB19A743E2D3B6D4A77FA01D512678,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4B71299B40D92E661B3A1EB62E4822B7,PinName="then",PinToolTip="\nExec",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_2 A04C8270440053337A55BD8E3F45BAD6,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=91A84D5F4AE9AF7EFBBAE088B4F5B299,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinToolTip="Target\nGame User Settings Object Reference",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultObject="/Script/Engine.Default__GameUserSettings",PersistentGuid=00000000000000000000000000000000,bHidden=True,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=6057B1BC4DDE264F10B4729AC15EFF77,PinName="ReturnValue",PinToolTip="Return Value\nGame User Settings Object Reference",Direction="EGPD_Output",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_2 4E9641AB409FB29EDEB1589F8A810810,K2Node_CallFunction_3 406553DE42B51BEC51A18DB69A291A84,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_1" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_1'"
   bDefaultsToPureFunc=True
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.KismetStringLibrary'",MemberName="EqualEqual_StriStri")
   NodePosX=282
   NodePosY=182
   NodeGuid=E1FEACA14DF9C343B7017FA46C6170F0
   CustomProperties Pin (PinId=E261D4EF4F0858990AE3A89F38C289A4,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinToolTip="Target\nKismet String Library Object Reference",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.KismetStringLibrary'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultObject="/Script/Engine.Default__KismetStringLibrary",PersistentGuid=00000000000000000000000000000000,bHidden=True,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=BD0B15634DA99B81004B19B038F845F4,PinName="A",PinToolTip="A\nString\n\nThe string to compare against",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_Event_0 4B1858BB438211BE02A300AF059EDD81,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=BBA91F46415F6BC1B58EC182D19D7964,PinName="B",PinToolTip="B\nString\n\nThe string to compare",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="true",PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=6A0AD9C74639EF17FD30F8BE3DBE67BB,PinName="ReturnValue",PinToolTip="Return Value\nBoolean\n\nTrue if the strings are equal, false otherwise",Direction="EGPD_Output",PinType.PinCategory="bool",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="false",AutogeneratedDefaultValue="false",LinkedTo=(K2Node_CallFunction_2 9223C8E140FC4A0C2BDF77ACB0DEABB5,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_2" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_2'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",MemberName="SetVSyncEnabled")
   NodePosX=708
   NodePosY=28
   NodeGuid=BB4DDEEB4F707C297BA7D582558A3E43
   CustomProperties Pin (PinId=A04C8270440053337A55BD8E3F45BAD6,PinName="execute",PinToolTip="\nExec",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_0 4B71299B40D92E661B3A1EB62E4822B7,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=8600737641A65EF065F347862FAEAD32,PinName="then",PinToolTip="\nExec",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_3 BDA5998E40F8E16FD8B0F7B73616EDA9,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4E9641AB409FB29EDEB1589F8A810810,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinToolTip="Target\nGame User Settings Object Reference",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_0 6057B1BC4DDE264F10B4729AC15EFF77,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=9223C8E140FC4A0C2BDF77ACB0DEABB5,PinName="bEnable",PinToolTip="Enable\nBoolean",PinType.PinCategory="bool",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="false",AutogeneratedDefaultValue="false",LinkedTo=(K2Node_CallFunction_1 6A0AD9C74639EF17FD30F8BE3DBE67BB,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_3" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_3'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",MemberName="ApplySettings")
   NodePosX=998
   NodePosY=28
   NodeGuid=6F567F7442FB55B2534DF0A23CA26B8C
   CustomProperties Pin (PinId=BDA5998E40F8E16FD8B0F7B73616EDA9,PinName="execute",PinToolTip="\nExec",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_2 8600737641A65EF065F347862FAEAD32,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=8ED82759471502165B47B8A18FE20623,PinName="then",PinToolTip="\nExec",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=406553DE42B51BEC51A18DB69A291A84,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinToolTip="Target\nGame User Settings Object Reference",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_0 6057B1BC4DDE264F10B4729AC15EFF77,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=45B03B92418771A00E708D90C4BF00DB,PinName="bCheckForCommandLineOverrides",PinToolTip="Check for Command Line Overrides\nBoolean",PinType.PinCategory="bool",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="false",AutogeneratedDefaultValue="TRUE",PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
```

:::note Why is the value text?
Every setting's value is a string: `"true"`, `"2"`, `"0.75"`. It keeps the plugin simple and lets one system carry any type. The reasoning is in [Design Decisions](./Design-Decisions.md#3-every-value-is-text).
:::

---

## 2. Add the Setting to a Page

A **Registry** is one page of your menu.

1. Right click → **Miscellaneous → Data Asset** → **Modular Settings Registry**. Name it `DA_Settings_Display`.
2. Open it and add an element to **Sections**. Set its **Display Name** to `Display`.
3. Add an element to that section's **Settings** and pick **Toggle Setting**.
4. Fill it in:
   - **Setting Name**: `VSync` (the ID, players never see it)
   - **Display Name**: `VSync` (the label, players do see it)
   - **Getter Setter**: `BPGS_VSync`
5. Save.

![The VSync toggle setting expanded in a registry, showing its Setting Name, Display Name and Getter Setter](./img/M05_RegistryVSync.png)

---

## 3. Draw the Row

Now we decide what a toggle looks like.

1. Right click → **User Interface → Widget Blueprint**, and pick **Modular Setting Entry Widget** as the parent. Name it `WBP_SettingRow_Toggle`.
2. In the Designer, add a **Text** for the label and a **Check Box** for the value.
3. In the class defaults, give it a **Style** (any Common Button Style).
4. In the Graph, wire up three things:

| When | Do |
| --- | --- |
| **On Setting Assigned** | Set the label to the setting's *Display Name*. |
| **On Setting Value Changed** | Set the check box to checked if `Value == "true"`. |
| **On Check State Changed** (the check box's own event) | `Get Setting` → `Set Value` with `"true"` or `"false"`. |

![The event graph of a toggle row widget: On Setting Assigned, On Setting Value Changed and the toggle's own changed event](./img/M06_ToggleRowWidget.png)

*The toggle row from Thrall Guard. It uses a custom toggle button instead of a check box and lets its parent class set the label, but it is the same three steps.*

That is the whole contract of a row: **show what you are told, report what the player did.**

---

## 4. Connect the Kind to the Row

The plugin needs to know that a *Toggle Setting* should be drawn with your new widget.

1. Right click → **Miscellaneous → Data Asset** → **Modular Setting Widget Mapping**. Name it `DA_SettingWidgets`.
2. Add an entry to **Row Widgets**: **Toggle Setting** on the left, `WBP_SettingRow_Toggle` on the right.
3. Save.

You do this once per kind. Your next fifty toggles will use the same row automatically.

---

## 5. Put It on Screen

1. Open your menu widget (or create a new Widget Blueprint).
2. From the Palette, drag in a **Modular Settings List View**. Name it `SettingsList` and check **Is Variable**.
3. With it selected:
   - **Widget Mapping**: `DA_SettingWidgets`
   - **Entry Widget Class**: `WBP_SettingRow_Toggle` (Unreal requires one here; the mapping decides what is really used)
4. On **Event Construct**, call `SettingsList` → **Set Registry** with `DA_Settings_Display`.
5. Add an **Apply** button that calls **Apply Changes**, and a **Discard** button that calls **Discard Changes**.

![The settings list view selected in the UMG designer, with its Widget Mapping set in the Details panel](./img/M08_ListViewDesigner.png)

---

## 6. Press Play

Open your menu and click the checkbox. Nothing happens to the game yet, and that is correct: the change is waiting. Press **Apply** and VSync changes. Toggle it again, press **Discard**, and the checkbox jumps back.

![Placeholder for a video of the finished quick start](./img/M09_QuickStartResult.png)

🎉 That's a complete settings menu. To add a second setting you only repeat **step 1 and 2**.

---

## Nothing Showed Up?

| Symptom | Check |
| --- | --- |
| The list is empty | Is **Set Registry** called, and is **Widget Mapping** set on the List View? |
| One setting is missing | Is its kind in the Widget Mapping? Search the Output Log for `LogModularGameSettings`. |
| No section title | Section titles need a **Section Widget Class** in the mapping. See [Building the UI](./Building-The-UI.md#section-titles). |
| The value resets after a restart | The plugin doesn't save anything by itself. Save in your **Set Value**, like `Apply Settings` above. |

More in [Troubleshooting](./Troubleshooting.md).
