#pragma once

#include "CoreMinimal.h"
#include "CWOTypes.generated.h"

UENUM(BlueprintType)
enum class ECWOPerceptionState : uint8
{
    Clarity         UMETA(DisplayName = "Clarity (Morok 0-24)"),
    Haze            UMETA(DisplayName = "Haze (Morok 25-49)"),
    Distortion      UMETA(DisplayName = "Distortion (Morok 50-74)"),
    DeepVeil        UMETA(DisplayName = "Deep Veil (Morok 75-89)"),
    WhisperSeize    UMETA(DisplayName = "Whisper Seize (Morok 90-100)")
};

UENUM(BlueprintType)
enum class ECWOEditAction : uint8
{
    SHOW_RAW,
    ADD_CONTEXT,
    BLUR_IDENTITY,
    CUT,
    DRAMATIZE
};

UENUM(BlueprintType)
enum class ECWOLieSealType : uint8
{
    Kinetic,
    Contradiction,
    Aura,
    AudioEcho
};

UENUM(BlueprintType)
enum class ECWONetworkMode : uint8
{
    OfflineLocal,
    MockVS,
    TestnetOptional
};

USTRUCT(BlueprintType)
struct FCWOShowSlot
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString ClipId;

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString ClipTag;

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    int32 BaseImpact = 0;

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    ECWOEditAction EditAction = ECWOEditAction::SHOW_RAW;

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    bool bExposesAllyIdentity = false;
};

USTRUCT(BlueprintType)
struct FCWOBroadcastResult
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadOnly) int32 CwoPrev = 0;
    UPROPERTY(BlueprintReadOnly) int32 CwoDelta = 0;
    UPROPERTY(BlueprintReadOnly) int32 CwoAfter = 0;
    UPROPERTY(BlueprintReadOnly) int32 LightDelta = 0;
    UPROPERTY(BlueprintReadOnly) int32 MorokDelta = 0;
    UPROPERTY(BlueprintReadOnly) bool bThreshold50Crossed = false;
    UPROPERTY(BlueprintReadOnly) TArray<FString> AudienceLinesRU;
    UPROPERTY(BlueprintReadOnly) TArray<FString> AudienceLinesEN;
};

USTRUCT(BlueprintType)
struct FCWOMemoryCrystalRecord
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadOnly) FString CrystalId;
    UPROPERTY(BlueprintReadOnly) FString SourceQuestId;
    UPROPERTY(BlueprintReadOnly) FString Sector;
    UPROPERTY(BlueprintReadOnly) FString ChoiceCode;
    UPROPERTY(BlueprintReadOnly) FString NarrativeRarity;
    UPROPERTY(BlueprintReadOnly) ECWONetworkMode NetworkMode = ECWONetworkMode::OfflineLocal;

    // Non-negotiable compliance invariants (always false / zero gameplay bonuses!)
    UPROPERTY(BlueprintReadOnly) bool bGameplayBonus = false;
    UPROPERTY(BlueprintReadOnly) bool bContentGating = false;
    UPROPERTY(BlueprintReadOnly) bool bYieldPromise = false;
    UPROPERTY(BlueprintReadOnly) bool bContainsRealPersonPII = false;
    UPROPERTY(BlueprintReadOnly) bool bContainsChildData = false;
};
