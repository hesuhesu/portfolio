using System.Reflection;

namespace callManager.WebServer.Services;

/// <summary>COM/런타임에서 반환값이 Task로 한 겹 감싸진 경우 언랩한다 (디버그 API와 프로덕션 GetRecord 처리 동일).</summary>
internal static class ComTaskUnwrap
{
    /// <summary>값이 Task/Task&lt;T&gt;이면 await 후 Result로 치환한다. 중첩 Task는 최대 5번까지 처리한다.</summary>
    public static async Task<(object? Value, int Depth)> UnwrapTaskLikeAsync(object? value)
    {
        int depth = 0;
        const int maxDepth = 5;
        object? current = value;
        while (depth < maxDepth && current is Task task)
        {
            await task.ConfigureAwait(false);
            Type taskType = task.GetType();
            PropertyInfo? resultProp = taskType.GetProperty("Result");
            current = resultProp?.GetValue(task);
            depth++;
        }

        return (current, depth);
    }
}
