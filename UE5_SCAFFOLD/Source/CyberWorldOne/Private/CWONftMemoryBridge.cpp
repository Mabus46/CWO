#include "CWONftMemoryBridge.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "Serialization/JsonWriter.h"
#include "Serialization/JsonSerializer.h"

FCWOMemoryCrystalRecord UCWONftMemoryBridge::RecordLocalCrystal(
    const FString& CrystalId,
    const FString& SourceQuestId,
    const FString& Sector,
    const FString& ChoiceCode,
    const FString& NarrativeRarity)
{
    FCWOMemoryCrystalRecord Rec;
    // Block child-data-related quest from ever generating an NFT
    if (SourceQuestId == TEXT("SQ_03_CHILDREN_OF_FUTURE"))
    {
        return Rec;
    }

    Rec.CrystalId = CrystalId;
    Rec.SourceQuestId = SourceQuestId;
    Rec.Sector = Sector;
    Rec.ChoiceCode = ChoiceCode;
    Rec.NarrativeRarity = NarrativeRarity;
    Rec.NetworkMode = bOfflineMemoryMode ? ECWONetworkMode::OfflineLocal : ECWONetworkMode::MockVS;

    // Hard-coded non-P2W & safety guarantees
    Rec.bGameplayBonus = false;
    Rec.bContentGating = false;
    Rec.bYieldPromise = false;
    Rec.bContainsRealPersonPII = false;
    Rec.bContainsChildData = false;

    LocalJournal.Add(Rec);
    return Rec;
}

bool UCWONftMemoryBridge::ExportMockJsonToSaved(const FCWOMemoryCrystalRecord& Record, bool bAgeGateVerified, FString& OutFilePath)
{
    if (Record.CrystalId.IsEmpty()) return false;

    TSharedRef<FJsonObject> Root = MakeShared<FJsonObject>();
    Root->SetStringField(TEXT("schema_version"), TEXT("1.0.0"));
    Root->SetStringField(TEXT("crystal_id"), Record.CrystalId);
    Root->SetStringField(TEXT("network_mode"), bOfflineMemoryMode ? TEXT("offline_local") : TEXT("mock_vs"));

    TSharedRef<FJsonObject> Compliance = MakeShared<FJsonObject>();
    Compliance->SetBoolField(TEXT("gameplay_bonus"), false);
    Compliance->SetBoolField(TEXT("content_gating"), false);
    Compliance->SetBoolField(TEXT("yield_promise"), false);
    Compliance->SetBoolField(TEXT("contains_real_person_pii"), false);
    Compliance->SetBoolField(TEXT("contains_child_data"), false);
    Compliance->SetBoolField(TEXT("age_gate_verified"), bAgeGateVerified);
    Compliance->SetBoolField(TEXT("kyc_aml_required_for_live_market"), true);
    Root->SetObjectField(TEXT("compliance"), Compliance);

    TSharedRef<FJsonObject> Meta = MakeShared<FJsonObject>();
    Meta->SetStringField(TEXT("source_quest_id"), Record.SourceQuestId);
    Meta->SetStringField(TEXT("sector"), Record.Sector);
    Meta->SetStringField(TEXT("choice_code"), Record.ChoiceCode);
    Meta->SetStringField(TEXT("narrative_rarity"), Record.NarrativeRarity);
    Root->SetObjectField(TEXT("narrative_metadata"), Meta);

    FString OutStr;
    TSharedRef<TJsonWriter<>> Writer = TJsonWriterFactory<>::Create(&OutStr);
    FJsonSerializer::Serialize(Root, Writer);

    OutFilePath = FPaths::ProjectSavedDir() / TEXT("MemoryCrystals") / (Record.CrystalId + TEXT(".json"));
    return FFileHelper::SaveStringToFile(OutStr, *OutFilePath);
}
