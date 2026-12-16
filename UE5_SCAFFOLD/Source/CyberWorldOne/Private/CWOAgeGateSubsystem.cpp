#include "CWOAgeGateSubsystem.h"

bool UCWOAgeGateSubsystem::VerifyBirthYearLocal(int32 BirthYear, int32 CurrentYear)
{
    // Purely local check; BirthYear is discarded immediately after computing boolean.
    const int32 ApproxAge = CurrentYear - BirthYear;
    bAge18Verified = (ApproxAge >= 18 && ApproxAge <= 120);
    return bAge18Verified;
}
