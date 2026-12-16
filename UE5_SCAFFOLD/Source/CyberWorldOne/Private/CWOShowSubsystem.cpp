#include "CWOShowSubsystem.h"

float UCWOShowSubsystem::GetTruthWeight(ECWOEditAction Action)
{
    switch (Action)
    {
    case ECWOEditAction::SHOW_RAW:      return 1.00f;
    case ECWOEditAction::ADD_CONTEXT:   return 1.25f;
    case ECWOEditAction::BLUR_IDENTITY: return 0.95f;
    case ECWOEditAction::CUT:           return 0.00f;
    case ECWOEditAction::DRAMATIZE:     return 0.65f;
    default:                            return 1.00f;
    }
}

FCWOBroadcastResult UCWOShowSubsystem::EvaluateBroadcast(const TArray<FCWOShowSlot>& Slots)
{
    FCWOBroadcastResult Res;
    Res.CwoPrev = CurrentCWO;
    if (Slots.Num() != 3)
    {
        Res.CwoAfter = CurrentCWO;
        return Res;
    }

    int32 BaseImpact = 0;
    float TruthSum = 0.f;
    int32 CutCount = 0;
    int32 DramatizeCount = 0;
    int32 RepeatCount = 0;
    TSet<FString> UniqueTags;

    for (const FCWOShowSlot& Slot : Slots)
    {
        BaseImpact += Slot.BaseImpact;
        TruthSum += GetTruthWeight(Slot.EditAction);
        UniqueTags.Add(Slot.ClipTag);
        if (RecentClipTags.Contains(Slot.ClipTag)) RepeatCount++;

        switch (Slot.EditAction)
        {
        case ECWOEditAction::SHOW_RAW:      Res.LightDelta += 2; break;
        case ECWOEditAction::ADD_CONTEXT:   Res.LightDelta += 4; Res.MorokDelta -= 2; break;
        case ECWOEditAction::BLUR_IDENTITY: Res.LightDelta += 1; break;
        case ECWOEditAction::CUT:           Res.LightDelta -= 2; Res.MorokDelta += 5; CutCount++; break;
        case ECWOEditAction::DRAMATIZE:     Res.LightDelta -= 5; Res.MorokDelta += 8; DramatizeCount++; break;
        }
    }

    const float TruthAvg = TruthSum / 3.f;
    const float NoveltyBonus = (UniqueTags.Num() == 3) ? 0.15f : 0.0f;
    const int32 CensorshipPen = 4 * CutCount;
    const int32 RepetitionDecay = 3 * RepeatCount;
    const int32 DramatizeBoost = 6 * DramatizeCount;

    // Exact match to 05_Show_CWO_System/show_cwo_spec.md
    Res.CwoDelta = FMath::RoundToInt(BaseImpact * TruthAvg * (1.f + NoveltyBonus) + DramatizeBoost - CensorshipPen - RepetitionDecay);
    CurrentCWO = FMath::Clamp(CurrentCWO + Res.CwoDelta, 0, 100);
    Res.CwoAfter = CurrentCWO;
    Res.bThreshold50Crossed = (CurrentCWO >= 50);

    // Moderated offline fallback audience simulation (never throws on offline mode)
    Res.AudienceLinesRU.Add(TEXT("Подождите… на моей карте эта вышка тоже помечена как «неактивная»."));
    Res.AudienceLinesEN.Add(TEXT("Wait… my map marks that relay tower as 'offline' too."));
    if (Res.bThreshold50Crossed)
    {
        Res.AudienceLinesRU.Add(TEXT("[АРХИВ 50 CWO]: Этот кадр сохранили как точку отсчёта."));
        Res.AudienceLinesEN.Add(TEXT("[ARCHIVE 50 CWO]: This frame was saved as the starting point."));
    }

    for (const FCWOShowSlot& Slot : Slots)
    {
        RecentClipTags.Add(Slot.ClipTag);
    }
    while (RecentClipTags.Num() > 6) RecentClipTags.RemoveAt(0);
    return Res;
}
