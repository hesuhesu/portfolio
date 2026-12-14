using callManager.WebServer.Services;
using Xunit;

namespace callManager.Tests;

public class MainExternalPhoneSelectorTests
{
    [Fact]
    public void Select_prefers_non070_TelnumPrt_of_Mainnum()
    {
        var entries = new[]
        {
            new MainExternalPhoneSelector.PhoneListEntry("07042889305", "0232889305", Mainnum: true),
            new MainExternalPhoneSelector.PhoneListEntry("07042889306", "07042889306", Mainnum: false),
            new MainExternalPhoneSelector.PhoneListEntry("07042889307", "07042889307", Mainnum: false),
        };

        MainExternalPhoneSelector.Selection? selection = MainExternalPhoneSelector.Select(entries);

        Assert.NotNull(selection);
        Assert.Equal("0232889305", selection!.DisplayNumber);
        Assert.Equal("07042889305", selection.LineTelnum);
        Assert.Contains("0232889305", selection.MatchDigitKeys);
        Assert.Contains("07042889305", selection.MatchDigitKeys);
    }

    [Fact]
    public void MatchesFocus_true_for_main_TelnumPrt_or_LineTelnum()
    {
        var entries = new[]
        {
            new MainExternalPhoneSelector.PhoneListEntry("07042889305", "02-3288-9305", Mainnum: true),
        };
        MainExternalPhoneSelector.Selection selection = MainExternalPhoneSelector.Select(entries)!;

        Assert.True(MainExternalPhoneSelector.MatchesFocus("0232889305", selection.MatchDigitKeys));
        Assert.True(MainExternalPhoneSelector.MatchesFocus("07042889305", selection.MatchDigitKeys));
        Assert.False(MainExternalPhoneSelector.MatchesFocus("07042889306", selection.MatchDigitKeys));
    }

    [Fact]
    public void Select_returns_null_when_all_070()
    {
        var entries = new[]
        {
            new MainExternalPhoneSelector.PhoneListEntry("07011112222", "07011112222", Mainnum: true),
        };

        Assert.Null(MainExternalPhoneSelector.Select(entries));
    }
}
