#include "CWODialogueSubsystem.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "Serialization/JsonReader.h"
#include "Serialization/JsonSerializer.h"

bool UCWODialogueSubsystem::LoadDatabaseFromDataDir(const FString& RelativeJsonPath)
{
    const FString FullPath = FPaths::ProjectContentDir() / TEXT("Data") / RelativeJsonPath;
    FString RawJson;
    if (!FFileHelper::LoadFileToString(RawJson, *FullPath))
    {
        return false;
    }

    TSharedPtr<FJsonObject> Root;
    TSharedRef<TJsonReader<>> Reader = TJsonReaderFactory<>::Create(RawJson);
    if (!FJsonSerializer::Deserialize(Reader, Root) || !Root.IsValid())
    {
        return false;
    }

    DialoguesById.Empty();
    const TArray<TSharedPtr<FJsonValue>>* Arr = nullptr;
    if (Root->TryGetArrayField(TEXT("dialogues"), Arr) && Arr)
    {
        for (const TSharedPtr<FJsonValue>& Val : *Arr)
        {
            TSharedPtr<FJsonObject> Obj = Val->AsObject();
            if (Obj.IsValid())
            {
                DialoguesById.Add(Obj->GetStringField(TEXT("dialogue_id")), Obj);
            }
        }
    }
    return DialoguesById.Num() > 0;
}

bool UCWODialogueSubsystem::HasDialogueLoaded(const FString& DialogueId) const
{
    return DialoguesById.Contains(DialogueId);
}

FString UCWODialogueSubsystem::GetLocalizedLine(const FString& DialogueId, const FString& NodeId, const FString& LangCode) const
{
    const TSharedPtr<FJsonObject>* DlgPtr = DialoguesById.Find(DialogueId);
    if (!DlgPtr || !DlgPtr->IsValid()) return TEXT("");

    const TSharedPtr<FJsonObject>* NodesObj = nullptr;
    if (!(*DlgPtr)->TryGetObjectField(TEXT("nodes"), NodesObj) || !NodesObj) return TEXT("");

    const TSharedPtr<FJsonObject>* NodeObj = nullptr;
    if (!(*NodesObj)->TryGetObjectField(NodeId, NodeObj) || !NodeObj) return TEXT("");

    const TSharedPtr<FJsonObject>* LineObj = nullptr;
    if (!(*NodeObj)->TryGetObjectField(TEXT("line"), LineObj) || !LineObj) return TEXT("");

    FString Out;
    if ((*LineObj)->TryGetStringField(LangCode, Out)) return Out;
    (*LineObj)->TryGetStringField(TEXT("ru"), Out);
    return Out;
}
