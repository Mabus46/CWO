#pragma once

#include "CoreMinimal.h"
#include "GameFramework/SaveGame.h"
#include "CWOSaveGame.generated.h"

UCLASS()
class CYBERWORLDONE_API UCWOSaveGame : public USaveGame
{
    GENERATED_BODY()

public:
    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    int32 SaveSchemaVersion = 1;

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    FString LanguageCode = TEXT("ru");

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    bool bOfflineMemoryMode = true;

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    bool bReducedVeilMode = false;

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    float Light = 15.f;

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    float Morok = 20.f;

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    int32 CurrentCWO = 28;

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    int32 ParsRemaining = 100;

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    TSet<FString> WorldFlags;

    UPROPERTY(VisibleAnywhere, Category="CWO|Save")
    TSet<FString> CollectedClips;
};
