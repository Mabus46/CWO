#pragma once

#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "CWOTypes.h"
#include "CWOShowSubsystem.generated.h"

UCLASS()
class CYBERWORLDONE_API UCWOShowSubsystem : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    UPROPERTY(BlueprintReadOnly, Category="CWO|Show")
    int32 CurrentCWO = 28; // Vertical Slice entry rating

    UPROPERTY(BlueprintReadOnly, Category="CWO|Show")
    TArray<FString> RecentClipTags;

    UFUNCTION(BlueprintCallable, Category="CWO|Show")
    FCWOBroadcastResult EvaluateBroadcast(const TArray<FCWOShowSlot>& Slots);

    UFUNCTION(BlueprintPure, Category="CWO|Show")
    bool IsThreshold50Reached() const { return CurrentCWO >= 50; }

    static float GetTruthWeight(ECWOEditAction Action);
};
