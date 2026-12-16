#pragma once

#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "CWOAgeGateSubsystem.generated.h"

/**
 * Local-only 18+ age gate & accessibility settings.
 * Never transmits birth year or PII over the network.
 */
UCLASS()
class CYBERWORLDONE_API UCWOAgeGateSubsystem : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    UPROPERTY(BlueprintReadOnly, Category="CWO|Compliance")
    bool bAge18Verified = false;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|Accessibility")
    bool bReducedVeilMode = false;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|Privacy")
    bool bTelemetryOptIn = false;

    UFUNCTION(BlueprintCallable, Category="CWO|Compliance")
    bool VerifyBirthYearLocal(int32 BirthYear, int32 CurrentYear);
};
