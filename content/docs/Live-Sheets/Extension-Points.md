---
sidebar_position: 8
---

# Extension Points

You can use Live Sheets for a long time without this page. Come here when the built-in pieces are not enough.

There are three things you can make yourself. Each one is a class you can extend in **Blueprint** or **C++**, and it shows up in the same dropdown as the built-in ones.

| I want to... | Extend | Override |
| --- | --- | --- |
| Get rows from somewhere new | **Live Sheet Refresher** | `Refresh`, then call `Finish Refresh` |
| Change the rows after they arrive | **Live Sheet Manipulator** | `Manipulate` |
| Read a new kind of cell | **Live Sheet Value** | `Set From Text` |

You can also **listen** to what happens. See [Events](#events) at the end.

---

## A Refresher of Your Own

Use it when your data lives somewhere the two built-in refreshers can't reach: a server that needs a login, a file on disk, a database, a console platform service.

**In Blueprint:**

1. Right click → **Blueprint Class** → pick **Live Sheet Refresher** as the parent. Name it `BPR_MyServer`.
2. Override the **Refresh** event. Get your data however you like.
3. Build the rows, and call **Finish Refresh** with **Success**, the **Rows** and a **Message**.
4. In a Live Sheet, pick `BPR_MyServer` in the **Refresher** dropdown.

:::info Blueprint placeholder: BPR_MyServer › Event Refresh
Nodes to copy: **Event Refresh** → build a **Live Sheet Rows** struct (a map of row name to **Live Sheet Row**, and each row holds a map of column name to cell text) → **Finish Refresh** (Success true, Rows, Message "Loaded").
:::

**In C++:**

```cpp
UCLASS(DisplayName = "My Server Refresher")
class UMyServerRefresher : public ULiveSheetRefresher
{
	GENERATED_BODY()

public:
	UPROPERTY(EditAnywhere, Category = "Live Sheet")
	FString Endpoint;

	virtual void Refresh_Implementation() override
	{
		FLiveSheetRows Rows;
		FLiveSheetRow& Sword = Rows.Rows.Add(TEXT("Sword"));
		Sword.Cells.Add(TEXT("Damage"), TEXT("12"));

		// Always call this, also when it failed. Otherwise the sheet waits for ever.
		FinishRefresh(true, Rows, TEXT("Loaded 1 row."));
	}
};
```

:::warning Always finish
Call **Finish Refresh** exactly when you're done, **also on failure** (with `Success` false). The sheet waits for it, and does not start another refresh until it comes. If you don't call it, the sheet never refreshes again.
:::

---

## A Manipulator of Your Own

Use it when you need a change that the four built-in manipulators can't make: a calculated column, a cleanup, a filter.

**In Blueprint:**

1. Make a Blueprint Class with **Live Sheet Manipulator** as the parent.
2. Override **Manipulate**. It gets the **Rows** and returns the rows to use.
3. In a Live Sheet, add it to **Manipulators**.

:::info Blueprint placeholder: BPM_AddDps › Manipulate
Nodes to copy: **Manipulate** (input **Rows**) → loop over the rows → read the `Damage` and `FireRate` cells → multiply → add a `DPS` cell to the row → set the row back → **Return Node** (Rows).
:::

**In C++**, this adds a `DPS` column:

```cpp
FLiveSheetRows UAddDpsColumn::Manipulate_Implementation(const FLiveSheetRows& Rows)
{
	FLiveSheetRows Result = Rows;
	for (TPair<FString, FLiveSheetRow>& Row : Result.Rows)
	{
		const double Damage = FCString::Atod(*Row.Value.Cells.FindRef(TEXT("Damage")));
		const double FireRate = FCString::Atod(*Row.Value.Cells.FindRef(TEXT("FireRate")));
		Row.Value.Cells.Add(TEXT("DPS"), FString::SanitizeFloat(Damage * FireRate));
	}
	return Result;
}
```

Manipulators run from **top to bottom**, and yours runs with all the others. Use **Multiple Manipulators** if you want to keep a group together.

---

## A Value Type of Your Own

Use it when a cell holds something the built-in types don't know: a percent, a time span, a curve name, a struct of yours.

**In Blueprint:**

1. Make a Blueprint Class with **Live Sheet Value** as the parent. Name it `BPV_Percent`.
2. Add a variable named **Value**, of the type you need (a Float for a percent).
3. Override **Set From Text**. It gets the cell's text. Read it into **Value** and return **true**, or return **false** if the text is not valid.
4. Pick `BPV_Percent` as the **Default Value** type of a column, or as the **Value Class** of **Get Value**.

:::info Blueprint placeholder: BPV_Percent › Set From Text
Nodes to copy: **Set From Text** (input **Text**) → remove the `%` sign with **Replace** → **Is Numeric**? → **Branch**: true → **To Float** ÷ 100 → **Set Value** → return **true**; false → return **false**.
:::

**In C++:**

```cpp
UCLASS(DisplayName = "Percent_Value")
class UPercentValue : public ULiveSheetValue
{
	GENERATED_BODY()

public:
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Live Sheet")
	float Value = 0.f;

	virtual bool SetFromText_Implementation(const FString& Text) override
	{
		FString Number = Text.TrimStartAndEnd();
		Number.RemoveFromEnd(TEXT("%"));
		if (!Number.IsNumeric())
		{
			return false;
		}
		Value = FCString::Atof(*Number) / 100.f;
		return true;
	}

	// A number needs no Value Map. Remove this line if texts like "Exists" should get a place in it.
	virtual bool UsesValueMap() const override { return false; }
};
```

In C++ you can also use the helpers in the `LiveSheetParse` namespace: `ToBool`, `ToColor` and `Split`.

---

## Events

React to refreshes, in Blueprint or C++.

| Event | On | Fires when |
| --- | --- | --- |
| **On Sheet Updated** | Live Sheet Subsystem | Any sheet got fresh rows. Gives the *Sheet Asset* and the *Sheet Data*. |
| **On Updated** | The **Update Sheet** node | The refresh you asked for is done, with a **Success** flag. |
| **On Refreshed** | Live Sheet Data | The rows of this sheet were replaced. |
| **On Refresh Failed** | Live Sheet Data | A refresh failed. Gives the **Message**. The old rows are kept. |

In C++, **Update Sheet Native** takes a lambda instead of a Blueprint event.

---

## Add the Module (C++)

To use these classes from your own C++ module, add `LiveSheets` to your `Build.cs`:

```csharp
PublicDependencyModuleNames.Add("LiveSheets");
```

---

## Next

- [Reference](./Reference.md): every class, property and function in one place.
