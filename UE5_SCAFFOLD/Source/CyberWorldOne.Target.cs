using UnrealBuildTool;

public class CyberWorldOneTarget : TargetRules
{
    public CyberWorldOneTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.V5;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_4;
        ExtraModuleNames.Add("CyberWorldOne");
    }
}
