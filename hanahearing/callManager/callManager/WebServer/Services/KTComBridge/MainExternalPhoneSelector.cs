namespace callManager.WebServer.Services;

/// <summary>GetPhoneList에서 070이 아닌 외부(대표) 번호를 고른다.</summary>
public static class MainExternalPhoneSelector
{
    public sealed record PhoneListEntry(string Telnum, string TelnumPrt, bool Mainnum);

    public sealed record Selection(string DisplayNumber, string LineTelnum, IReadOnlyList<string> MatchDigitKeys);

    public static string DigitsOnly(string? phone)
    {
        if (string.IsNullOrWhiteSpace(phone))
        {
            return string.Empty;
        }

        Span<char> buffer = stackalloc char[phone.Length];
        int n = 0;
        foreach (char c in phone)
        {
            if (char.IsDigit(c))
            {
                buffer[n++] = c;
            }
        }

        return n == 0 ? string.Empty : new string(buffer[..n]);
    }

    /// <summary>KT 인터넷전화(070…) 여부. 빈 번호는 false.</summary>
    public static bool IsInternetPhone070(string? phone)
    {
        string digits = DigitsOnly(phone);
        return digits.Length >= 3 && digits.StartsWith("070", StringComparison.Ordinal);
    }

    /// <summary>
    /// TelnumPrt(우선)·Telnum 중 070이 아닌 번호를 메인으로 선택.
    /// Mainnum=true 우선, 없으면 목록 순 첫 non-070.
    /// </summary>
    public static Selection? Select(IReadOnlyList<PhoneListEntry> entries)
    {
        if (entries == null || entries.Count == 0)
        {
            return null;
        }

        PhoneListEntry? chosen = null;
        string? display = null;

        foreach (PhoneListEntry entry in entries.Where(e => e.Mainnum).Concat(entries.Where(e => !e.Mainnum)))
        {
            string prt = entry.TelnumPrt?.Trim() ?? string.Empty;
            string tel = entry.Telnum?.Trim() ?? string.Empty;

            if (!string.IsNullOrEmpty(prt)
                && prt is not "(속성 없음)"
                && !IsInternetPhone070(prt))
            {
                chosen = entry;
                display = DigitsOnly(prt).Length > 0 ? DigitsOnly(prt) : prt;
                break;
            }

            if (!string.IsNullOrEmpty(tel) && !IsInternetPhone070(tel))
            {
                chosen = entry;
                display = DigitsOnly(tel).Length > 0 ? DigitsOnly(tel) : tel;
                break;
            }
        }

        if (chosen == null || string.IsNullOrEmpty(display))
        {
            return null;
        }

        var matchKeys = new List<string>();
        AddMatchKey(matchKeys, display);
        AddMatchKey(matchKeys, chosen.Telnum);
        AddMatchKey(matchKeys, chosen.TelnumPrt);

        return new Selection(display, chosen.Telnum?.Trim() ?? string.Empty, matchKeys);
    }

    public static bool MatchesFocus(string? callee, IReadOnlyCollection<string> matchDigitKeys)
    {
        if (matchDigitKeys == null || matchDigitKeys.Count == 0)
        {
            return true;
        }

        string calleeDigits = DigitsOnly(callee);
        if (string.IsNullOrEmpty(calleeDigits))
        {
            return false;
        }

        foreach (string key in matchDigitKeys)
        {
            if (string.Equals(key, calleeDigits, StringComparison.Ordinal))
            {
                return true;
            }
        }

        return false;
    }

    private static void AddMatchKey(List<string> keys, string? phone)
    {
        string digits = DigitsOnly(phone);
        if (string.IsNullOrEmpty(digits))
        {
            return;
        }

        if (!keys.Contains(digits, StringComparer.Ordinal))
        {
            keys.Add(digits);
        }
    }
}
