using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Serialization;
using callManager.WebServer.Models;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace callManager.WebServer.Services;

public enum RecordingStatus
{
    SavedLocally,
    Uploaded,
    UploadFailed
}

public record RecordingManifestEntry
{
    [JsonPropertyName("dbid")]
    public string Dbid { get; init; } = string.Empty;

    [JsonPropertyName("callId")]
    public string CallId { get; init; } = string.Empty;

    [JsonPropertyName("caller")]
    public string Caller { get; init; } = string.Empty;

    [JsonPropertyName("callee")]
    public string Callee { get; init; } = string.Empty;

    [JsonPropertyName("recordId")]
    public int RecordId { get; init; }

    [JsonPropertyName("status")]
    [JsonConverter(typeof(JsonStringEnumConverter))]
    public RecordingStatus Status { get; init; }

    [JsonPropertyName("createdAt")]
    public DateTime CreatedAt { get; init; }

    [JsonPropertyName("uploadedAt")]
    public DateTime? UploadedAt { get; init; }

    [JsonPropertyName("uploadError")]
    public string? UploadError { get; init; }

    [JsonPropertyName("audioFile")]
    public string AudioFile { get; init; } = string.Empty;

    [JsonPropertyName("transcriptFile")]
    public string TranscriptFile { get; init; } = string.Empty;
}

public class RecordingManifestService
{
    private readonly string _manifestPath;
    private readonly ILogger<RecordingManifestService> _logger;
    private readonly object _fileLock = new();

    public RecordingManifestService(
        ILogger<RecordingManifestService> logger,
        IConfiguration configuration)
    {
        _logger = logger;
        var localSaveDirectory = configuration.GetValue<string>("HanaHearingBackend:LocalSaveDirectory")
            ?? "C:\\NICEVCAT\\CallUploads";

        if (!Directory.Exists(localSaveDirectory))
        {
            Directory.CreateDirectory(localSaveDirectory);
        }

        _manifestPath = Path.Combine(localSaveDirectory, "recording_manifest.json");
    }

    public void AddOrUpdate(CallRecordingUploadData uploadData, string status)
    {
        lock (_fileLock)
        {
            try
            {
                var entries = LoadManifest();
                var statusEnum = Enum.Parse<RecordingStatus>(status, ignoreCase: true);

                var existingIndex = entries.FindIndex(e => e.Dbid == uploadData.Dbid);
                var entry = new RecordingManifestEntry
                {
                    Dbid = uploadData.Dbid,
                    CallId = uploadData.CallId,
                    Caller = uploadData.Caller,
                    Callee = uploadData.Callee,
                    RecordId = uploadData.RecordId,
                    Status = statusEnum,
                    CreatedAt = DateTime.UtcNow,
                    UploadedAt = statusEnum == RecordingStatus.Uploaded ? DateTime.UtcNow : null,
                    UploadError = null,
                    AudioFile = uploadData.AudioFileName,
                    TranscriptFile = uploadData.TranscriptFileName
                };

                if (existingIndex >= 0)
                {
                    entries[existingIndex] = entry;
                }
                else
                {
                    entries.Add(entry);
                }

                SaveManifest(entries);
                _logger.LogInformation("Recording manifest updated for DBID: {DBID}, Status: {Status}", uploadData.Dbid, status);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to add or update recording manifest for DBID: {DBID}", uploadData.Dbid);
            }
        }
    }

    public void MarkUploaded(string dbid)
    {
        lock (_fileLock)
        {
            try
            {
                var entries = LoadManifest();
                var entry = entries.FirstOrDefault(e => e.Dbid == dbid);

                if (entry != null)
                {
                    var index = entries.IndexOf(entry);
                    entries[index] = entry with
                    {
                        Status = RecordingStatus.Uploaded,
                        UploadedAt = DateTime.UtcNow,
                        UploadError = null
                    };

                    SaveManifest(entries);
                    _logger.LogInformation("Recording marked as uploaded for DBID: {DBID}", dbid);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to mark recording as uploaded for DBID: {DBID}", dbid);
            }
        }
    }

    public void MarkFailed(string dbid, string errorMessage)
    {
        lock (_fileLock)
        {
            try
            {
                var entries = LoadManifest();
                var entry = entries.FirstOrDefault(e => e.Dbid == dbid);

                if (entry != null)
                {
                    var index = entries.IndexOf(entry);
                    entries[index] = entry with
                    {
                        Status = RecordingStatus.UploadFailed,
                        UploadError = errorMessage
                    };

                    SaveManifest(entries);
                    _logger.LogWarning("Recording marked as failed for DBID: {DBID}, Error: {Error}", dbid, errorMessage);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to mark recording as failed for DBID: {DBID}", dbid);
            }
        }
    }

    /// <summary>매니페스트에서 최근 N일 이내 항목을 반환한다.</summary>
    public IReadOnlyList<RecordingManifestEntry> GetEntriesSince(DateTime utcCutoff)
    {
        lock (_fileLock)
        {
            return LoadManifest()
                .Where(e => e.CreatedAt >= utcCutoff)
                .OrderByDescending(e => e.CreatedAt)
                .ToList();
        }
    }

    /// <summary>로컬 저장 디렉터리 경로.</summary>
    public string LocalSaveDirectory => Path.GetDirectoryName(_manifestPath) ?? "C:\\NICEVCAT\\CallUploads";

    public void CleanupOldRecordings(TimeSpan retentionPeriod)
    {
        lock (_fileLock)
        {
            try
            {
                var entries = LoadManifest();
                var cutoffDate = DateTime.UtcNow - retentionPeriod;
                var oldEntries = entries.Where(e => e.CreatedAt < cutoffDate).ToList();

                if (!oldEntries.Any())
                {
                    _logger.LogDebug("No old recordings to clean up");
                    return;
                }

                var localSaveDirectory = Path.GetDirectoryName(_manifestPath) ?? "";

                foreach (var entry in oldEntries)
                {
                    try
                    {
                        var audioPath = Path.Combine(localSaveDirectory, entry.AudioFile);
                        if (File.Exists(audioPath))
                        {
                            File.Delete(audioPath);
                            _logger.LogInformation("Deleted audio file: {FilePath}", audioPath);
                        }

                        var transcriptPath = Path.Combine(localSaveDirectory, entry.TranscriptFile);
                        if (File.Exists(transcriptPath))
                        {
                            File.Delete(transcriptPath);
                            _logger.LogInformation("Deleted transcript file: {FilePath}", transcriptPath);
                        }

                        entries.Remove(entry);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "Failed to delete files for DBID: {DBID}", entry.Dbid);
                    }
                }

                SaveManifest(entries);
                _logger.LogInformation("Cleanup completed. Removed {Count} old recording entries older than {Days} days",
                    oldEntries.Count, retentionPeriod.TotalDays);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to cleanup old recordings");
            }
        }
    }

    private List<RecordingManifestEntry> LoadManifest()
    {
        try
        {
            if (!File.Exists(_manifestPath))
            {
                return new List<RecordingManifestEntry>();
            }

            var json = File.ReadAllText(_manifestPath);
            if (string.IsNullOrWhiteSpace(json))
            {
                return new List<RecordingManifestEntry>();
            }

            using (var doc = JsonDocument.Parse(json))
            {
                var root = doc.RootElement;
                if (root.TryGetProperty("recordings", out var recordingsArray))
                {
                    var entries = JsonSerializer.Deserialize<List<RecordingManifestEntry>>(recordingsArray.GetRawText());
                    return entries ?? new List<RecordingManifestEntry>();
                }
            }

            return new List<RecordingManifestEntry>();
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Failed to load manifest, returning empty list");
            return new List<RecordingManifestEntry>();
        }
    }

    private void SaveManifest(List<RecordingManifestEntry> entries)
    {
        try
        {
            var manifest = new { recordings = entries };
            var json = JsonSerializer.Serialize(manifest, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_manifestPath, json);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to save manifest to {Path}", _manifestPath);
        }
    }
}
