---
sidebar_position: 2
---

# Quick Start

Read the damage of a weapon from an online table and print it on the screen. It takes about ten minutes and needs no C++.

You don't need a sheet of your own yet. We host a small sample file you can use: a list of four weapons.

```text
https://elmarath.com/live-sheets/weapons.json
```

Open it in your browser to see the data. Each weapon is one row, with a *Damage*, a *FireRate*, a *ReloadSeconds* and a *Magazine* value.

---

## Install

Install **Live Sheets** like any other plugin ([Unreal's guide](https://dev.epicgames.com/documentation/unreal-engine/plugins-in-unreal-engine)). If you bought it, just enable it in *Edit → Plugins → Live Sheets* and restart the editor.

![The Plugins window with Live Sheets enabled](./img/LS_EnablePlugin.png)

---

## 1. Create a Live Sheet

A Live Sheet is the asset that stands for one table.

1. Right click in the Content Browser → **Live Sheets → Live Sheet**.
2. Name it `LS_Weapons`.
3. Double click it to open.

![The Content Browser right click menu with Live Sheets, Live Sheet](./img/LS_CreateAsset.png)

---

## 2. Pick Where the Data Is

1. In the Details panel, open **Sheet** and click the **Refresher** dropdown.
2. Pick **JSON URL Refresher**.
3. Set **Url** to `https://elmarath.com/live-sheets/weapons.json`.
4. Leave **Row Key Field** as `Name`. That is the field that holds the name of each row.

![The Refresher dropdown in the Live Sheet details, listing None, Google Sheet Refresher and JSON URL Refresher](./img/LS_PickRefresher.webp)

---

## 3. Refresh in the Editor

1. Click **Refresh Now** at the top of the Details panel.
2. A green message says *Live Sheet refreshed*. Rows appear in **Preview**.
3. **Save the asset.** The rows are saved with it.

![The Refresh Now button, the green Live Sheet refreshed message and the Preview filled with rows](./img/LS_RefreshNow.webp)

:::tip Why save?
The saved rows are the **starting data** of your game. If the player has no internet, the game still has numbers to use. See [Use It In Your Game](./Using-In-Your-Game.md#4-save-a-copy-in-the-asset).
:::

---

## 4. Tell the Columns What They Hold

Every cell is text at first. Give each column a **type** so you get a real number back.

:::note This step is optional
Without a type, **Get Value** reads the text as whatever type you ask for. But typed columns give you a **Preview**, a **default value** for empty cells, and a column that cannot be read by mistake as the wrong thing. We recommend it.
:::

1. Open **Columns** inside **Sheet**. There is one entry per column.
2. For each column, click **Default Value** and pick a type:

| Column | Type |
| --- | --- |
| `Damage` | **Integer_Value** |
| `FireRate` | **Float_Value** |
| `ReloadSeconds` | **Float_Value** |
| `Magazine` | **Integer_Value** |
| `Name` | Leave empty. It is the row name. |

3. Look at **Preview**. Numbers are now shown as numbers.

![The Columns list of a Live Sheet, with a type for each column and a Value Map for the Mesh column](./img/LS_ColumnTypes.webp)

The **Preview** lists every row and shows each cell the way the game reads it:

![The Preview of a Live Sheet, with the cells of one row shown as a string, a mesh, numbers, true or false and a Gameplay Tag](./img/LS_Preview.png)

:::note What is the Default Value?
It is the value used when a cell is empty or cannot be read. Its *type* is what matters most. Read more in [How It Works](./Core-Concepts.md#column-types).
:::

---

## 5. Read a Value in Blueprint

In any Blueprint, for example your Level Blueprint:

1. Add **Event BeginPlay**.
2. Call **Get Live Sheet Subsystem**.
3. Drag from it and call **Get Sheet Data**. Set **Sheet Asset** to `LS_Weapons`.
4. Drag from the result and call **Get Value**:
   - **Row**: `Rifle`
   - **Column**: `Damage`
   - **Value Class**: `Integer_Value`
5. Drag from the result and read its **Value**. Connect it to **Print String**.

:::info Blueprint: LS_Weapons › Print the rifle's damage
**Event BeginPlay** → **Get Live Sheet Subsystem** → **Get Sheet Data** (Sheet Asset `LS_Weapons`) → **Get Value** (Row `Rifle`, Column `Damage`, Value Class `Integer_Value`) → **Value** → **Print String**.
:::

:::tip Two things called Value
**Get Value** (a function on the sheet) gives you a *value object*. That object has a variable named **Value** that holds the number. So you read it in two steps: first the function, then the variable.
:::

---

## 6. Play

Press **Play**. The screen prints `22`, the damage of the rifle.

That's it. The game read a number from a table on the internet.

---

## 7. Keep It Fresh (Optional)

Right now the game uses the rows you saved in step 3. To download new rows while the game runs, pick one:

- **Auto refresh.** In the Live Sheet, turn on **Auto Refresh** and set **Auto Refresh Seconds**. The first refresh happens the first time you call **Get Sheet Data**, then it repeats.
- **Refresh on demand.** Call **Update Sheet** on the subsystem. It has an **On Updated** event that tells you when the new rows are in.

![The Auto Refresh settings of a Live Sheet: a checkbox and the number of seconds](./img/LS_AutoRefresh.png)

This is **Update Sheet** with its **On Updated** pin wired to a custom event. The event gets the new *Sheet Data*, the *Sheet Asset* and a *Success* flag. Here it then reads the **Damage** of the first row. Pick your own sheet in **Sheet Asset**.

```blueprint
Begin Object Class=/Script/BlueprintGraph.K2Node_CustomEvent Name="K2Node_CustomEvent_1" ExportPath="/Script/BlueprintGraph.K2Node_CustomEvent'/_GF_MUS_LiveSheet/UI/LivePluginNews/WBP_Carousel_LivePluginNews.WBP_Carousel_LivePluginNews:EventGraph.K2Node_CustomEvent_1'"
   CustomFunctionName="HandleSheetUpdated"
   NodePosX=864
   NodePosY=304
   NodeGuid=48CC98A247B704DE8E42ABB7DDCBB06E
   CustomProperties Pin (PinId=B199B4B94548DA5884860C88DFB44558,PinName="OutputDelegate",Direction="EGPD_Output",PinType.PinCategory="delegate",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(MemberParent="/Script/UMG.WidgetBlueprintGeneratedClass'/_GF_MUS_LiveSheet/UI/LivePluginNews/WBP_Carousel_LivePluginNews.WBP_Carousel_LivePluginNews_C'",MemberName="HandleSheetUpdated",MemberGuid=48CC98A247B704DE8E42ABB7DDCBB06E),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_1 B5035CF445B63FD97E8FE688D23CE87E,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=E088A7E44124315AC4D1C3A15483B434,PinName="then",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=48E108134DF53E05D913CCB52440A810,PinName="SheetData",Direction="EGPD_Output",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetData'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_5 847BF76E4670E990947F2AAC1CD25D5F,K2Node_CallFunction_8 09D4FC714277C62B9F41FCBF892F84F0,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=3BBC4D8645BB05387985218DAD9981BB,PinName="SheetAsset",Direction="EGPD_Output",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheet'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=D1A1126043D8B3986B0576A04FE813F6,PinName="bSuccess",Direction="EGPD_Output",PinType.PinCategory="bool",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties UserDefinedPin (PinName="SheetData",PinType=(PinCategory="object",PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetData'"),DesiredPinDirection=EGPD_Output)
   CustomProperties UserDefinedPin (PinName="SheetAsset",PinType=(PinCategory="object",PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheet'"),DesiredPinDirection=EGPD_Output)
   CustomProperties UserDefinedPin (PinName="bSuccess",PinType=(PinCategory="bool"),DesiredPinDirection=EGPD_Output)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_GetSubsystem Name="K2Node_GetSubsystem_0" ExportPath="/Script/BlueprintGraph.K2Node_GetSubsystem'/_GF_MUS_LiveSheet/UI/LivePluginNews/WBP_Carousel_LivePluginNews.WBP_Carousel_LivePluginNews:EventGraph.K2Node_GetSubsystem_0'"
   CustomClass="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetSubsystem'"
   NodePosX=1136
   NodePosY=210
   NodeGuid=33D013244E949DAAE6DA4D839525948F
   CustomProperties Pin (PinId=EBFB7D684A0E8F236E5CACB22C9EE652,PinName="ReturnValue",Direction="EGPD_Output",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetSubsystem'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_1 0459735B4CF2416BAEE40EA109151882,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_1" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_LiveSheet/UI/LivePluginNews/WBP_Carousel_LivePluginNews.WBP_Carousel_LivePluginNews:EventGraph.K2Node_CallFunction_1'"
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetSubsystem'",MemberName="UpdateSheet")
   NodePosX=1136
   NodeGuid=F2D3E0E9442157B48C4D42AE8C38F3BF
   CustomProperties Pin (PinId=00A13B7444BE06DAEB1ECBAC8ADFE234,PinName="execute",PinToolTip="\nExec",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_4 62EA9439234B12ED86961CB53DFA495F,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=BF8C69684E45C61EC59A23A7D916B648,PinName="then",PinToolTip="\nExec",Direction="EGPD_Output",PinType.PinCategory="exec",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=0459735B4CF2416BAEE40EA109151882,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinToolTip="Target\nLive Sheet Subsystem Object Reference",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetSubsystem'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_GetSubsystem_0 EBFB7D684A0E8F236E5CACB22C9EE652,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=FB4B25D249CC4E85FB37E69291507E48,PinName="SheetAsset",PinToolTip="Sheet Asset\nLive Sheet Object Reference",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheet'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultObject="/Game/Data/LiveSheets/LS_Weapons.LS_Weapons",PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=B5035CF445B63FD97E8FE688D23CE87E,PinName="OnUpdated",PinToolTip="On Updated\nDelegate",PinType.PinCategory="delegate",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(MemberParent="/Script/CoreUObject.Package'/Script/LiveSheets'",MemberName="OnLiveSheetUpdated__DelegateSignature"),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CustomEvent_1 B199B4B94548DA5884860C88DFB44558,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_5" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_LiveSheet/UI/LivePluginNews/WBP_Carousel_LivePluginNews.WBP_Carousel_LivePluginNews:EventGraph.K2Node_CallFunction_5'"
   bDefaultsToPureFunc=True
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetData'",MemberName="GetValue")
   NodePosX=1552
   NodePosY=336
   NodeGuid=68E0B4664AC5FB663C8EA98DC9A1B91F
   CustomProperties Pin (PinId=847BF76E4670E990947F2AAC1CD25D5F,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinToolTip="Target\nLive Sheet Data Object Reference",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetData'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CustomEvent_1 48E108134DF53E05D913CCB52440A810,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=15616A9A41CEA293E10400826DFFC47A,PinName="Row",PinToolTip="Row\nString",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_GetArrayItem_0 FAFE74064996135008D053A07EC01C46,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=34612A1F4E7C9BCCD3BF1F8C39A0F79F,PinName="Column",PinToolTip="Column\nString",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="Damage",PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=772546314D588C9984A7029783F3B9C8,PinName="ValueClass",PinToolTip="Value Class\nLive Sheet Value Class Reference",PinType.PinCategory="class",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetValue'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=True,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultObject="/Script/LiveSheets.LiveSheetFloatValue",PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=4F22048C48048BBEAE271A90CE40E6ED,PinName="ReturnValue",PinToolTip="Return Value\nFloat Value Object Reference",Direction="EGPD_Output",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetFloatValue'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_CallFunction Name="K2Node_CallFunction_8" ExportPath="/Script/BlueprintGraph.K2Node_CallFunction'/_GF_MUS_LiveSheet/UI/LivePluginNews/WBP_Carousel_LivePluginNews.WBP_Carousel_LivePluginNews:EventGraph.K2Node_CallFunction_8'"
   bDefaultsToPureFunc=True
   FunctionReference=(MemberParent="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetData'",MemberName="GetRowNames")
   NodePosX=1088
   NodePosY=427
   NodeGuid=289AB23248E6D220F5353E9F1412AD5C
   CustomProperties Pin (PinId=09D4FC714277C62B9F41FCBF892F84F0,PinName="self",PinFriendlyName=NSLOCTEXT("K2Node", "Target", "Target"),PinToolTip="Target\nLive Sheet Data Object Reference",PinType.PinCategory="object",PinType.PinSubCategory="",PinType.PinSubCategoryObject="/Script/CoreUObject.Class'/Script/LiveSheets.LiveSheetData'",PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CustomEvent_1 48E108134DF53E05D913CCB52440A810,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=38DBF1424095B4F59BB4F498177FDD0F,PinName="ReturnValue",PinToolTip="Return Value\nArray of Strings",Direction="EGPD_Output",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=Array,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_GetArrayItem_0 4B40CD064805B6C7F2791D987DF79996,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
Begin Object Class=/Script/BlueprintGraph.K2Node_GetArrayItem Name="K2Node_GetArrayItem_0" ExportPath="/Script/BlueprintGraph.K2Node_GetArrayItem'/_GF_MUS_LiveSheet/UI/LivePluginNews/WBP_Carousel_LivePluginNews.WBP_Carousel_LivePluginNews:EventGraph.K2Node_GetArrayItem_0'"
   NodePosX=1312
   NodePosY=464
   NodeGuid=96986C9E49FC5597825003BE56242F55
   CustomProperties Pin (PinId=4B40CD064805B6C7F2791D987DF79996,PinName="Array",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=Array,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_8 38DBF1424095B4F59BB4F498177FDD0F,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=EACDCADB4FAF32D4E8B2E28989FB7460,PinName="Dimension 1",PinType.PinCategory="int",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=False,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,DefaultValue="0",AutogeneratedDefaultValue="0",PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
   CustomProperties Pin (PinId=FAFE74064996135008D053A07EC01C46,PinName="Output",Direction="EGPD_Output",PinType.PinCategory="string",PinType.PinSubCategory="",PinType.PinSubCategoryObject=None,PinType.PinSubCategoryMemberReference=(),PinType.PinValueType=(),PinType.ContainerType=None,PinType.bIsReference=True,PinType.bIsConst=False,PinType.bIsWeakPointer=False,PinType.bIsUObjectWrapper=False,PinType.bSerializeAsSinglePrecisionFloat=False,LinkedTo=(K2Node_CallFunction_5 15616A9A41CEA293E10400826DFFC47A,),PersistentGuid=00000000000000000000000000000000,bHidden=False,bNotConnectable=False,bDefaultValueIsReadOnly=False,bDefaultValueIsIgnored=False,bAdvancedView=False,bOrphanedPin=False,)
End Object
```

---

## 8. Use Your Own Data

Ready for your own data? Swap the data source. Nothing else changes.

### A Google Sheet

1. Make a Google Sheet. Put the **column names in the first row** and one item per row below it. The first column is the row name.
2. Click **Share** and set it to **Anyone with the link → Viewer**.
3. In your Live Sheet, change the **Refresher** to **Google Sheet Refresher** and paste the share link into **Sheet Link**.
4. Click **Refresh Now**.

| Name | Damage | FireRate |
| --- | --- | --- |
| Pistol | 12 | 6.5 |
| Rifle | 22 | 9 |

### Your Own API

Live Sheets is not only for Google Sheets and JSON files. If your data lives on your own server, behind a login or in a database, write a small **refresher** for it, in Blueprint or C++. Pick it in the **Refresher** dropdown, and your Blueprints keep reading values the same way. See [Bring Your Own API](./Extension-Points.md).

More about the data sources in [Data Sources](./Data-Sources.md).

---

## Nothing Showing?

A red message after **Refresh Now** says what is wrong, for example a wrong link. If **Get Value** returns nothing, check that the row and column names match the sheet. See [Troubleshooting](./Troubleshooting.md).
