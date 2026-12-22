---
sidebar_position: 2
---

# Quick Start

Build a settings menu with one setting: a **VSync** toggle. It takes about ten minutes and needs no C++.

:::warning
The plugin is C++ code only and ships no widgets. You make the row widgets and the menu that shows them, which you can do entirely in the editor.

To see how a row is made, or to copy one, download the [Example Project](./Example-Project.md).
:::

## Install

1. Use Unreal Engine's docs on how to install a [Plugin](https://dev.epicgames.com/documentation/unreal-engine/plugins-in-unreal-engine). Or if you have purchased the plugin, just enable it under **Edit → Plugins → Modular Game Settings**.

---

## 1. Create the Getter/Setter

The Getter/Setter reads, sets and saves the value. VSync lives in Game User Settings.

1. Right click in the Content Browser → **Blueprint Class**.
2. Pick **Modular Setting Getter Setter** as the parent. Name it `BPGS_VSync`.
3. Override **Get Value**: return `"true"` or `"false"` from `Get Game User Settings → Is VSync Enabled`.
4. Override **Set Value**: call `Set VSync Enabled` with `Value == "true"`, then `Apply Non Resolution Settings`. This puts the value into use.
5. Override **Save Value**: call `Save Settings`. This remembers it for next time.

:::warning Set Value must not save
Keep saving in **Save Value**. A preview calls **Set Value** only, so that it can be taken back. That is also why step 4 doesn't use `Apply Settings`, which saves.
:::

:::tip
A value is text: `"true"`, `"2"`, `"0.75"`, `"SpaceBar"`. It travels as a **Modular Setting Value**, and a String pin connects to it directly. The editor adds the conversion for you.
:::

These are the **Set Value** and **Save Value** events of `BPGS_VSync` from the [Example Project](./Example-Project.md). Drag to move around. Ctrl + scroll (or pinch) to zoom.

```blueprint
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_7" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_7'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",MemberName="SaveSettings")
   NodePosX=448
   NodePosY=432
   NodeGuid=EDF47B87724FDC3E8FCC39A2163015AB
   CustomProperties Pin (PinId=A27A5D78144A85A0DFEAFFAC64359558,PinName="execute",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_0 4B71299B40D92E661B3A1EB62E4822B7,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4AE673D37D4664FD394D7F95E97F7EBC,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=E815206E374DB5C9858F8BB80612B5B5,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_0 6057B1BC4DDE264F10B4729AC15EFF77,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_0" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_0'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",MemberName="GetGameUserSettings")
   NodePosX=176
   NodePosY=448
   NodeGuid=7EBBC0072B469CFF30E17E91586BC95A
   CustomProperties Pin (PinId=2CA1FC29441726AD51D64FBF82A70352,PinName="execute",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_Event_1 FF71C956504DF7611F2D2A9A26E54968,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4B71299B40D92E661B3A1EB62E4822B7,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_7 A27A5D78144A85A0DFEAFFAC64359558,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=91A84D5F4AE9AF7EFBBAE088B4F5B299,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultObject="/Script/Engine.Default__GameUserSettings",PersistentGuid=00000000000000000000000000000000,bHidden=True,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=6057B1BC4DDE264F10B4729AC15EFF77,PinName="ReturnValue",Direction="EGPD_Output",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_7 E815206E374DB5C9858F8BB80612B5B5,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_5" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_5'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",MemberName="ApplyNonResolutionSettings")
   NodePosX=976
   NodePosY=16
   NodeGuid=11C74B25164947603005ED9E3F6EF30E
   CustomProperties Pin (PinId=44FD5BBA1D4A8B2DE4209EA42084D03E,PinName="execute",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_2 8600737641A65EF065F347862FAEAD32,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=634DB7A1ED4A2B4D2B32C88FA9B8268B,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=6AEA131C0E4D4D7ABD27BD99E162D944,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_6 6057B1BC4DDE264F10B4729AC15EFF77,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_BreakStruct Name="K2Node_BreakStruct_0" ExportPath="/Script/BlueprintGraph.K2Node_BreakStruct'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_BreakStruct_0'"
   bMadeAfterOverridePinRemoval=True
   ShowPinForProperties(0)=(PropertyName="Value",PropertyFriendlyName="Value",PropertyTooltip=NSLOCTEXT("UObjectToolTips", "ModularSettingValue:Value", "The value as text."),CategoryName="Value",bShowPin=True,bCanToggleVisibility=True)
   ShowPinForProperties(1)=(PropertyName="Args",PropertyFriendlyName="Args",PropertyTooltip=NSLOCTEXT("UObjectToolTips", "ModularSettingValue:Args", "Additional info that can be passed through to the setting\'s getter/setter. A change to them is a change of the value."),CategoryName="Value",bShowPin=True,bCanToggleVisibility=True)
   StructType="/Script/CoreUObject.ScriptStruct'/Script/ModularGameSettings.ModularSettingValue'"
   NodePosX=6
   NodePosY=135
   NodeGuid=765DD4C3E2455A1ABA7A2482973A01E6
   CustomProperties Pin (PinId=D559DA2F3D4F2A823DBFA7870D2929F0,PinName="ModularSettingValue",PinType.PinCategory="struct",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.ScriptStruct'/Script/ModularGameSettings.ModularSettingValue'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=True,PinType.bIsConst=True,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_Event_0 4B1858BB438211BE02A300AF059EDD81,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=01353E330643FA18B6BA86BD5992F276,PinName="Value",PinFriendlyName=INVTEXT("Value"),PinToolTip="Value\nString\n\nThe value as text.",Direction="EGPD_Output",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_1 BD0B15634DA99B81004B19B038F845F4,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=89DB352147E3B76AB9119FB43421B4BC,PinName="Args",PinFriendlyName=INVTEXT("Args"),PinToolTip="Args\nArray of Strings\n\nAdditional info that can be passed through to the setting\'s getter/setter. A change to them is a change of the value.",Direction="EGPD_Output",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=Array,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_Event Name="K2Node_Event_1" ExportPath="/Script/BlueprintGraph.K2Node_Event'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_Event_1'"
   EventReference=(MemberParent="/Script/CoreUObject.Class'/Script/ModularGameSettings.ModularSettingGetterSetter'",MemberName="SaveValue")
   bOverrideFunction=True
   NodePosX=-48
   NodePosY=448
   NodeGuid=365457AD3748E7731B21EAA28F764D4E
   CustomProperties Pin (PinId=95F45FD7354272C34ED96597648BCD4A,PinName="OutputDelegate",Direction="EGPD_Output",PinType.PinCategory="delegate",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(MemberParent="/Script/CoreUObject.Class'/Script/ModularGameSettings.ModularSettingGetterSetter'",MemberName="SaveValue"),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=FF71C956504DF7611F2D2A9A26E54968,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_0 2CA1FC29441726AD51D64FBF82A70352,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4EB2761F7847BB4FBE05119B334ABDD8,PinName="PendingValue",PinToolTip="Pending Value\nModular Setting Value Structure (by ref)",Direction="EGPD_Output",PinType.PinCategory="struct",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.ScriptStruct'/Script/ModularGameSettings.ModularSettingValue'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=True,PinType.bIsConst=True,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_2" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_2'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",MemberName="SetVSyncEnabled")
   NodePosX=708
   NodePosY=12
   NodeGuid=BB4DDEEB4F707C297BA7D582558A3E43
   CustomProperties Pin (PinId=A04C8270440053337A55BD8E3F45BAD6,PinName="execute",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_6 4B71299B40D92E661B3A1EB62E4822B7,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=8600737641A65EF065F347862FAEAD32,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_5 44FD5BBA1D4A8B2DE4209EA42084D03E,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4E9641AB409FB29EDEB1589F8A810810,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_6 6057B1BC4DDE264F10B4729AC15EFF77,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=9223C8E140FC4A0C2BDF77ACB0DEABB5,PinName="bEnable",PinType.PinCategory="bool",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="false",AutogeneratedDefaultValue="false",LinkedTo=(K2Node_CallFunction_1 6A0AD9C74639EF17FD30F8BE3DBE67BB,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_1" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_1'"
   bDefaultsToPureFunc=True
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.KismetStringLibrary'",MemberName="EqualEqual_StriStri")
   NodePosX=336
   NodePosY=160
   ErrorType=4
   NodeGuid=E1FEACA14DF9C343B7017FA46C6170F0
   CustomProperties Pin (PinId=E261D4EF4F0858990AE3A89F38C289A4,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.KismetStringLibrary'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultObject="/Script/Engine.Default__KismetStringLibrary",PersistentGuid=00000000000000000000000000000000,bHidden=True,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=BD0B15634DA99B81004B19B038F845F4,PinName="A",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_BreakStruct_0 01353E330643FA18B6BA86BD5992F276,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=BBA91F46415F6BC1B58EC182D19D7964,PinName="B",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="true",PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=6A0AD9C74639EF17FD30F8BE3DBE67BB,PinName="ReturnValue",Direction="EGPD_Output",PinType.PinCategory="bool",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="false",AutogeneratedDefaultValue="false",LinkedTo=(K2Node_CallFunction_2 9223C8E140FC4A0C2BDF77ACB0DEABB5,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_6" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_CallFunction_6'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",MemberName="GetGameUserSettings")
   NodePosX=282
   NodePosY=28
   NodeGuid=100D91CB421FC126CDC9929EC40B1618
   CustomProperties Pin (PinId=2CA1FC29441726AD51D64FBF82A70352,PinName="execute",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_Event_0 56DB19A743E2D3B6D4A77FA01D512678,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4B71299B40D92E661B3A1EB62E4822B7,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_2 A04C8270440053337A55BD8E3F45BAD6,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=91A84D5F4AE9AF7EFBBAE088B4F5B299,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultObject="/Script/Engine.Default__GameUserSettings",PersistentGuid=00000000000000000000000000000000,bHidden=True,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=6057B1BC4DDE264F10B4729AC15EFF77,PinName="ReturnValue",Direction="EGPD_Output",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/Engine.GameUserSettings'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_2 4E9641AB409FB29EDEB1589F8A810810,K2Node_CallFunction_5 6AEA131C0E4D4D7ABD27BD99E162D944,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_Event Name="K2Node_Event_0" ExportPath="/Script/BlueprintGraph.K2Node_Event'/_GF_MUS_ModularGameSettings/UI/GameUserSettings/Blueprints/BPGS_VSync.BPGS_VSync:EventGraph.K2Node_Event_0'"
   EventReference=(MemberParent="/Script/CoreUObject.Class'/Script/ModularGameSettings.ModularSettingGetterSetter'",MemberName="SetValue")
   bOverrideFunction=True
   NodePosX=-80
   NodePosY=28
   ErrorType=4
   NodeGuid=6271E52F443E6FB4CB6F94A359777BE4
   CustomProperties Pin (PinId=A2C93455401E1CF66A3DBC801D2D7A51,PinName="OutputDelegate",Direction="EGPD_Output",PinType.PinCategory="delegate",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(MemberParent="/Script/CoreUObject.Class'/Script/ModularGameSettings.ModularSettingGetterSetter'",MemberName="SetValue"),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=56DB19A743E2D3B6D4A77FA01D512678,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_6 2CA1FC29441726AD51D64FBF82A70352,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4B1858BB438211BE02A300AF059EDD81,PinName="Value",PinToolTip="Value\nModular Setting Value Structure (by ref)",Direction="EGPD_Output",PinType.PinCategory="struct",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.ScriptStruct'/Script/ModularGameSettings.ModularSettingValue'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=True,PinType.bIsConst=True,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_BreakStruct_0 D559DA2F3D4F2A823DBFA7870D2929F0,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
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
   - **Update Mode**: leave it on **Cache Only**, so the change waits for Apply.
   - **Getter Setter**: `BPGS_VSync`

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

A row only does two things: show what it is told, and report what the player did.

:::tip
You don't have to use **Modular Setting Entry Widget** as the parent. The events come from the **Modular Setting Widget** interface. A widget of your own gets the same events if it implements that interface and **User Object List Entry**.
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
5. Add an **Apply** button that calls **Apply Pending**, and a **Revert** button that calls **Revert Pending**. (You can show or hide these buttons with **Get Pending Save Status**.)

![The list view in the UMG designer, with its Widget Mapping set](./img/M08_ListViewDesigner.png)

---

## 6. Play

Click the check box. Nothing changes in the game yet. Press **Apply** and VSync changes and is saved. Toggle it again and press **Revert**, and the check box goes back.

To try a preview, set the setting's **Update Mode** to **Preview**: VSync now changes as soon as you click, and **Revert** puts it back.

That's a complete menu. To add another setting, repeat steps 1 and 2.

## Nothing Showing?

| Problem | Check |
| --- | --- |
| The list is empty | **Set Registry** is called, and **Widget Mapping** is set. |
| One setting is missing | Its kind is in the Widget Mapping. Search the Output Log for `LogModularGameSettings`. |
| The value resets after restart | The plugin doesn't save. Save in your **Save Value**. |

More in [Troubleshooting](./Troubleshooting.md).
