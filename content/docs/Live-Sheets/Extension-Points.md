---
sidebar_position: 5
---

# Bring Your Own API

Live Sheets is not tied to Google Sheets or JSON. Those are only the two **refreshers** that come in the box. A refresher is a small class that fetches rows from *somewhere*, and you can write your own.

Point it at **your own API**, a server that needs a login, a database, a platform service or a file, and your game reads that data with the same **Get Value** nodes as everything else. Nothing else in your game changes.

You can use Live Sheets for a long time without this page. Come here when the built-in sources are not enough.

There are three things you can make yourself. Each one is a class you can extend in **Blueprint** or **C++**, and it shows up in the same dropdown as the built-in ones.

| I want to... | Extend | Override |
| --- | --- | --- |
| Get rows from my own API, server, database or file | **Live Sheet Refresher** | `Refresh`, then call `Finish Refresh` |
| Change the rows after they arrive | **Live Sheet Manipulator** | `Manipulate` |
| Read a new kind of cell | **Live Sheet Value** | `Set From Text` |

You can also **listen** to what happens. See [Events](#events) at the end.

---

## What a Refresher Hands Back

Whatever your API looks like, a refresher always ends the same way: it hands back **rows**. That is a table of text. For every **row name**, the cells by **column name**.

| Row name | Cells |
| --- | --- |
| `Sword` | `Damage` = `12`, `Price` = `150` |
| `Bow` | `Damage` = `8`, `Price` = `90` |

Numbers, true/false and lists are just text in a cell: `"12"`, `"TRUE"`, `"Sword;Axe"`. The plugin converts them when you read them, as the column's type says. So your API can answer in any format. Your refresher turns the answer into rows.

For example, an API that answers like this:

```json
{ "items": [ { "id": "Sword", "damage": 12 }, { "id": "Bow", "damage": 8 } ] }
```

needs a refresher that reads `items`, uses `id` as the row name, and turns every other field into a cell.

---

## A Refresher of Your Own

Use it when your data lives somewhere the two built-in refreshers can't reach: an API that needs a key or a login, a database, a file on disk, a console platform service.

:::note The built-in refreshers send a plain request
Both the Google Sheet and the JSON URL refresher send a plain `GET`, with no login and no custom headers. An API that wants a key or a token needs a refresher of your own.
:::

**In Blueprint:**

1. Right click → **Blueprint Class** → pick **Live Sheet Refresher** as the parent. Name it `BPR_MyServer`.
2. Add a variable for each setting you want, for example `Url`, and tick **Instance Editable**. It then shows up in the Live Sheet, next to the refresher, like the settings of the built-in ones.
3. Override the **Refresh** event. Ask your API for the data.
4. When the answer comes, build the rows and call **Finish Refresh** with **Success**, the **Rows** and a **Message**. If the request failed, call it with **Success** off and say why in the **Message**.
5. In a Live Sheet, pick `BPR_MyServer` in the **Refresher** dropdown, fill in its settings and click **Refresh Now**.

:::info Blueprint placeholder: BPR_MyServer › Event Refresh
Nodes to copy: **Event Refresh** → your web request node (address from the `Url` variable, your key in a header) → in its completed event: read the answer → build a **Live Sheet Rows** struct (a map of row name to **Live Sheet Row**, and each row holds a map of column name to cell text) → **Finish Refresh** (Success true, Rows, Message "Loaded"). If the request failed: **Finish Refresh** with Success false and the error as the Message.
:::

:::warning Blueprint needs a way to make web requests
Unreal has no built-in Blueprint node for web requests. For an API in Blueprint, use a plugin that adds them, or the Blueprint nodes of your platform's own service. If you would rather not, write just the refresher in C++ (below) and keep everything else in Blueprint.
:::

**In C++**, this refresher asks an API with a key and turns its answer into rows. The API answers with a JSON array, and every item has an `id`:

```cpp
// MyApiRefresher.h
#pragma once

#include "CoreMinimal.h"
#include "Interfaces/IHttpRequest.h"
#include "LiveSheetRefresher.h"
#include "MyApiRefresher.generated.h"

UCLASS(DisplayName = "My API Refresher")
class UMyApiRefresher : public ULiveSheetRefresher
{
	GENERATED_BODY()

public:
	/** The address of your API. It answers with a JSON array of objects. */
	UPROPERTY(EditAnywhere, Category = "Live Sheet")
	FString Url;

	/** Sent as the Authorization header. Use a key that is meant for players. */
	UPROPERTY(EditAnywhere, Category = "Live Sheet")
	FString AuthToken;

	virtual void Refresh_Implementation() override;

private:
	void HandleResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bConnected);
};
```

```cpp
// MyApiRefresher.cpp
#include "MyApiRefresher.h"

#include "Dom/JsonObject.h"
#include "Dom/JsonValue.h"
#include "HttpModule.h"
#include "Interfaces/IHttpResponse.h"
#include "Serialization/JsonReader.h"
#include "Serialization/JsonSerializer.h"

namespace
{
	// Every cell is text, so a number or a true/false is turned into text here.
	FString ToText(const TSharedPtr<FJsonValue>& Value)
	{
		if (!Value.IsValid())
		{
			return FString();
		}
		switch (Value->Type)
		{
		case EJson::String:
			return Value->AsString();
		case EJson::Number:
			return FString::SanitizeFloat(Value->AsNumber(), 0);
		case EJson::Boolean:
			return Value->AsBool() ? TEXT("TRUE") : TEXT("FALSE");
		default:
			return FString();
		}
	}
}

void UMyApiRefresher::Refresh_Implementation()
{
	const TSharedRef<IHttpRequest, ESPMode::ThreadSafe> Request = FHttpModule::Get().CreateRequest();
	Request->SetURL(Url);
	Request->SetVerb(TEXT("GET"));
	Request->SetHeader(TEXT("Authorization"), AuthToken);
	// A server that never answers must not block the sheet for ever.
	Request->SetTimeout(20.f);
	Request->OnProcessRequestComplete().BindUObject(this, &UMyApiRefresher::HandleResponse);
	Request->ProcessRequest();
}

void UMyApiRefresher::HandleResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bConnected)
{
	// Finish in every case, also when something went wrong.
	if (!bConnected || !Response.IsValid() || !EHttpResponseCodes::IsOk(Response->GetResponseCode()))
	{
		FinishRefresh(false, FLiveSheetRows(), TEXT("The API did not answer."));
		return;
	}

	TArray<TSharedPtr<FJsonValue>> Items;
	const TSharedRef<TJsonReader<>> Reader = TJsonReaderFactory<>::Create(Response->GetContentAsString());
	if (!FJsonSerializer::Deserialize(Reader, Items))
	{
		FinishRefresh(false, FLiveSheetRows(), TEXT("The answer is not a JSON array."));
		return;
	}

	// One row for every item. "id" is the row name, every field is a cell.
	FLiveSheetRows Rows;
	for (const TSharedPtr<FJsonValue>& Item : Items)
	{
		const TSharedPtr<FJsonObject>* Object = nullptr;
		FString RowName;
		if (!Item.IsValid() || !Item->TryGetObject(Object) || !(*Object)->TryGetStringField(TEXT("id"), RowName))
		{
			continue;
		}

		FLiveSheetRow& Row = Rows.Rows.Add(RowName);
		for (const TPair<FString, TSharedPtr<FJsonValue>>& Field : (*Object)->Values)
		{
			Row.Cells.Add(Field.Key, ToText(Field.Value));
		}
	}

	FinishRefresh(true, Rows, FString::Printf(TEXT("Loaded %d rows."), Rows.Rows.Num()));
}
```

The `Url` and `AuthToken` show up in the Live Sheet, under the refresher, like the settings of the built-in ones. Pick **My API Refresher** and click **Refresh Now** to see your rows in the Preview.

:::warning Always finish
Call **Finish Refresh** exactly when you're done, **also on failure** (with `Success` false). The sheet waits for it, and does not start another refresh until it comes. If you don't call it, the sheet never refreshes again.

Give your web request a **timeout**, so a server that never answers still ends in a failure instead of a sheet that waits for ever.
:::

:::warning Keep secrets out of the asset
A key typed into your refresher is saved in the Live Sheet asset and ships with your game, where a player can find it. Use a key that is meant for players and can only read, or let your server hand out a short-lived token. Whatever the game can read, a player can read.
:::

---

## How Live Is It?

Live Sheets **asks** for new rows. It does not wait for the source to call it. A refresh starts when:

- **Auto Refresh** is on and its timer runs out. The timer runs every **60 seconds** by default, and never faster than every **1 second**.
- Your game calls **Update Sheet**.
- You click **Refresh Now** in the editor. This runs your refresher in the editor too, so you can see the rows in the **Preview** before you play.

Only one refresh runs at a time, so your refresher is never asked twice at once.

:::tip Does your source push data, like a WebSocket?
Keep the newest data in your refresher, and call **Update Sheet** when a message arrives. **Refresh** then answers at once with what you kept, and your game follows within a moment.
:::

---

## A Manipulator of Your Own

Use it when you need a change that the four built-in manipulators can't make: a calculated column, a cleanup, a filter.

A manipulator works on the rows, whatever made them. The same one works with the Google Sheet refresher, the JSON refresher and your own.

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
4. Pick `BPV_Percent` as the **Default Value** type of a column, or as the **Value Class** of **Get Value**. The result of **Get Value** is then your own type, so its **Value** is ready to read.

:::info Blueprint placeholder: BPV_Percent › Set From Text
Nodes to copy: **Set From Text** (input **Text**) → remove the `%` sign with **Replace** → **Is Numeric**? → **Branch**: true → **To Float** ÷ 100 → **Set Value** → return **true**; false → return **false**.
:::

A Blueprint value type always gets a **Value Map**. Turning that off is a C++ option, shown below.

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

To use these classes from your own C++ module, add `LiveSheets` to your `Build.cs`. A refresher that makes web requests, like the one above, also needs `HTTP` and `Json`:

```csharp
PrivateDependencyModuleNames.AddRange(new string[] { "LiveSheets", "HTTP", "Json" });
```

---

## Next

- [Recipes](./Recipes.md#read-your-own-api): a step by step example with your own API.
- [Reference](./Reference.md): every class, property and function in one place.
