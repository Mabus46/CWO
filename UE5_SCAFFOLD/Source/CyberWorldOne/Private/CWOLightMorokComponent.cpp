#include "CWOLightMorokComponent.h"

UCWOLightMorokComponent::UCWOLightMorokComponent()
{
    PrimaryComponentTick.bCanEverTick = true;
}

float UCWOLightMorokComponent::GetClarityIndex() const
{
    // Exact GDD §4.1 formula
    return FMath::Clamp(Light * 1.0f - Morok * 0.85f + SafeZoneBonus, -100.f, 100.f);
}

ECWOPerceptionState UCWOLightMorokComponent::GetPerceptionState() const
{
    if (Morok >= 90.f) return ECWOPerceptionState::WhisperSeize;
    if (Morok >= 75.f) return ECWOPerceptionState::DeepVeil;
    if (Morok >= 50.f) return ECWOPerceptionState::Distortion;
    if (Morok >= 25.f) return ECWOPerceptionState::Haze;
    return ECWOPerceptionState::Clarity;
}

void UCWOLightMorokComponent::ApplyPerceptionDelta(float LightDelta, float MorokDelta)
{
    Light = FMath::Clamp(Light + LightDelta, 0.f, 100.f);
    Morok = FMath::Clamp(Morok + MorokDelta, 0.f, 100.f);
    BroadcastState();
}

bool UCWOLightMorokComponent::TryActivateSolarRay()
{
    if (bSolarRayActive || SolarRayCooldownLeft > 0.f)
    {
        return false;
    }
    bSolarRayActive = true;
    SolarRayTimeLeft = SolarRayDuration + (Light >= 80.f ? 2.f : 0.f);
    SolarRayCooldownLeft = SolarRayCooldown;
    OnSolarRayStateChanged.Broadcast(true);
    return true;
}

void UCWOLightMorokComponent::ResolveWhisperSeizeQTE(bool bSuccess)
{
    if (bSuccess)
    {
        Morok = FMath::Min(Morok, 65.f);
    }
    else
    {
        Morok = 50.f;
        ParsRemaining = FMath::Max(0, ParsRemaining - 2);
        OnParsChanged.Broadcast(ParsRemaining);
    }
    BroadcastState();
}

void UCWOLightMorokComponent::TickComponent(float DeltaTime, ELevelTick TickType, FActorComponentTickFunction* ThisTickFunction)
{
    Super::TickComponent(DeltaTime, TickType, ThisTickFunction);

    if (bSolarRayActive)
    {
        SolarRayTimeLeft -= DeltaTime;
        if (SolarRayTimeLeft <= 0.f)
        {
            bSolarRayActive = false;
            OnSolarRayStateChanged.Broadcast(false);
        }
    }
    if (SolarRayCooldownLeft > 0.f)
    {
        SolarRayCooldownLeft = FMath::Max(0.f, SolarRayCooldownLeft - DeltaTime);
    }
}

void UCWOLightMorokComponent::BroadcastState()
{
    OnPerceptionChanged.Broadcast(Light, Morok, GetPerceptionState());
}
