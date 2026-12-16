#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "CWOTypes.h"
#include "CWOLightMorokComponent.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_ThreeParams(FOnPerceptionChanged, float, Light, float, Morok, ECWOPerceptionState, NewState);
DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FOnSolarRayStateChanged, bool, bActive);
DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FOnParsChanged, int32, ParsRemaining);

UCLASS(ClassGroup=(CyberWorldOne), meta=(BlueprintSpawnableComponent))
class CYBERWORLDONE_API UCWOLightMorokComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UCWOLightMorokComponent();

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|Perception")
    float Light = 15.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|Perception")
    float Morok = 20.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|Perception")
    float SafeZoneBonus = 0.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|Canon")
    int32 ParsRemaining = 100; // PDF p.6: "сто парсов"

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|SolarRay")
    float SolarRayDuration = 5.f; // GDD §4.1: 5s base -> 8s -> 10s

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="CWO|SolarRay")
    float SolarRayCooldown = 14.f;

    UPROPERTY(BlueprintAssignable, Category="CWO|Events")
    FOnPerceptionChanged OnPerceptionChanged;

    UPROPERTY(BlueprintAssignable, Category="CWO|Events")
    FOnSolarRayStateChanged OnSolarRayStateChanged;

    UPROPERTY(BlueprintAssignable, Category="CWO|Events")
    FOnParsChanged OnParsChanged;

    UFUNCTION(BlueprintPure, Category="CWO|Perception")
    float GetClarityIndex() const;

    UFUNCTION(BlueprintPure, Category="CWO|Perception")
    ECWOPerceptionState GetPerceptionState() const;

    UFUNCTION(BlueprintCallable, Category="CWO|Perception")
    void ApplyPerceptionDelta(float LightDelta, float MorokDelta);

    UFUNCTION(BlueprintCallable, Category="CWO|SolarRay")
    bool TryActivateSolarRay();

    UFUNCTION(BlueprintCallable, Category="CWO|Perception")
    void ResolveWhisperSeizeQTE(bool bSuccess);

    UFUNCTION(BlueprintPure, Category="CWO|SolarRay")
    bool IsSolarRayActive() const { return bSolarRayActive; }

protected:
    virtual void TickComponent(float DeltaTime, ELevelTick TickType, FActorComponentTickFunction* ThisTickFunction) override;

private:
    bool bSolarRayActive = false;
    float SolarRayTimeLeft = 0.f;
    float SolarRayCooldownLeft = 0.f;
    void BroadcastState();
};
