#pragma once

#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "CWODialogueSubsystem.generated.h"

UCLASS()
class CYBERWORLDONE_API UCWODialogueSubsystem : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category="CWO|Dialogue")
    bool LoadDatabaseFromDataDir(const FString& RelativeJsonPath);

    UFUNCTION(BlueprintPure, Category="CWO|Dialogue")
    bool HasDialogueLoaded(const FString& DialogueId) const;

    UFUNCTION(BlueprintPure, Category="CWO|Dialogue")
    FString GetLocalizedLine(const FString& DialogueId, const FString& NodeId, const FString& LangCode) const;

private:
    TMap<FString, TSharedPtr<class FJsonObject>> DialoguesById;
};
