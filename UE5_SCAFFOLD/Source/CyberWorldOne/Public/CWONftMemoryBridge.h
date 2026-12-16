#pragma once

#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "CWOTypes.h"
#include "CWONftMemoryBridge.generated.h"

/**
 * Optional, non-P2W, offline-first Memory Crystal bridge.
 * Never gates quests/endings, never attaches real person/child PII, never makes financial promises.
 */
UCLASS()
class CYBERWORLDONE_API UCWONftMemoryBridge : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|NFT")
    bool bOfflineMemoryMode = true; // ON by default per compliance

    UPROPERTY(BlueprintReadOnly, Category="CWO|NFT")
    TArray<FCWOMemoryCrystalRecord> LocalJournal;

    UFUNCTION(BlueprintCallable, Category="CWO|NFT")
    FCWOMemoryCrystalRecord RecordLocalCrystal(
        const FString& CrystalId,
        const FString& SourceQuestId,
        const FString& Sector,
        const FString& ChoiceCode,
        const FString& NarrativeRarity);

    UFUNCTION(BlueprintCallable, Category="CWO|NFT")
    bool ExportMockJsonToSaved(const FCWOMemoryCrystalRecord& Record, bool bAgeGateVerified, FString& OutFilePath);
};
