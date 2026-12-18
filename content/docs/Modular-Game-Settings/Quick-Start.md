---
sidebar_position: 2
---

# Quick Start

Build a settings menu with one setting: a **VSync** toggle. It takes about ten minutes and needs no C++.

:::warning
Please not that this is only a C++ only plugin. It is very easy to create and bind that setting's events to a widget in the editor, but the widget is your own to make or the panel that you display those widgets.

But ofcourse this plugin comes with a sample project that you can download and see how a setting widget gets made (Or just copy if you want.).
:::

## Install

1. Use Unreal Engine's docs on how to install a [Plugin](https://dev.epicgames.com/documentation/unreal-engine/plugins-in-unreal-engine). Or if you have purchased the plugin just enable it in your Edit->Plugins->Modular Game Settings.

---

## 1. Create the Getter/Setter

The Getter/Setter reads and writes the value. VSync lives in Game User Settings.

1. Right click in the Content Browser → **Blueprint Class**.
2. Pick **Modular Setting Getter Setter** as the parent. Name it `BPGS_VSync`.
3. Override **Get Value**: return `"true"` or `"false"` from `Get Game User Settings → Is VSync Enabled`.
4. Override **Set Value**: call `Set VSync Enabled` with `Value == "true"`, then `Apply Settings`.

:::tip
Every value is string: `"true"`, `"2"`, `"0.75", "SomeStructValue`. in this plugin. 

That is because, every saved setting is stored as a string on some .ini file anyway, so every save-able value can be converted to a string.
:::

This is the finished `BPGS_VSync` from the [Example Project](./Example-Project.md). Drag to move around. Ctrl + scroll (or pinch) to zoom.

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

---

## 2. Create the Registry

A registry is one page of the menu.

1. Right click → **Miscellaneous → Data Asset** → **Modular Settings Registry**. Name it `DA_Settings_Display`.
2. Add an element to **Sections**. Set its **Display Name** to `Display`.
3. Add an element to the section's **Settings** and pick **Toggle Setting**.
4. Fill it in:
   - **Setting Name**: `VSync`. This is the ID. Players never see it.
   - **Display Name**: `VSync`. This is the label.
   - **Getter Setter**: `BPGS_VSync`

![The VSync toggle setting in a registry](./img/M05_RegistryVSync.png)

---

## 3. Create the Row Widget

1. Right click → **User Interface → Widget Blueprint**. Pick **Modular Setting Entry Widget** as the parent. Name it `WBP_SettingRow_Toggle`.
2. In the Designer, add a **Text** for the label and a **Check Box** for the value.
3. In the class defaults, set a **Style** (any Common Button Style).
4. In the Graph, add three things:

| When | Do |
| --- | --- |
| **On Setting Assigned** | Set the label to the setting's *Display Name*. |
| **On Setting Value Changed** | Check the box if `Value == "true"`. |
| **On Check State Changed** | `Get Setting → Set Value` with `"true"` or `"false"`. |

:::Warning
Following widget does not use a **Checkbox** but a custom widget. But the logic is the same as the checkbox.
:::

![The event graph of a toggle row widget](./img/M06_ToggleRowWidget.png)

A row only does two things: show what it is told, and report what the player did.


:::tip
You actually do not have to use "Modular Setting Entry Widget" as parent. That class is there for just making stuff faster.

The actual logic actually comes from the `Modular Game Settings` Interface which you can add to your widgets.

So you can access the same settings events in your custom widget if you were to use that interface.
:::

---

## 4. Create the Widget Mapping

1. Right click → **Miscellaneous → Data Asset** → **Modular Setting Widget Mapping**. Name it `DA_SettingWidgets`.
2. Add an entry to **Row Widgets**: **Toggle Setting** → `WBP_SettingRow_Toggle`.

Every toggle you add later uses this row.

---

## 5. Show It

1. In your menu widget, drag in a **Modular Settings List View**. Name it `SettingsList` and enable **Is Variable**.
2. Set **Widget Mapping** to `DA_SettingWidgets`.
3. Set **Entry Widget Class** to `WBP_SettingRow_Toggle`. Unreal requires one. The mapping decides what is really used.
4. On **Event Construct**, call `SettingsList → Set Registry` with `DA_Settings_Display`.
5. Add an **Apply** button that calls **Apply Changes**, and a **Discard** button that calls **Discard Changes**. (You can hide or show these buttons based on if a setting in the registry is "dirty".)

![The list view in the UMG designer, with its Widget Mapping set](./img/M08_ListViewDesigner.png)

---

## 6. Play

Click the check box. Nothing changes in the game yet. Press **Apply** and VSync changes. Toggle it again and press **Discard**, and the check box goes back.

That's a complete menu. To add another setting, repeat steps 1 and 2.

## Nothing Showing?

| Problem | Check |
| --- | --- |
| The list is empty | **Set Registry** is called, and **Widget Mapping** is set. |
| One setting is missing | Its kind is in the Widget Mapping. Search the Output Log for `LogModularGameSettings`. |
| The value resets after restart | The plugin doesn't save. Save in your **Set Value**. |

More in [Troubleshooting](./Troubleshooting.md).
