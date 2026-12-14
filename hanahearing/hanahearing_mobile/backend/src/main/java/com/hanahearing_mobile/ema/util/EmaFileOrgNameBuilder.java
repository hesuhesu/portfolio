package com.hanahearing_mobile.ema.util;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/** mo_ema_file.file_orgname — test/live_yyyyMMddHHmmss_센터명_이름 */
public final class EmaFileOrgNameBuilder {

    private static final DateTimeFormatter TIMESTAMP =
            DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

    private EmaFileOrgNameBuilder() {
    }

    public static String build(
            boolean practice,
            LocalDateTime savedAt,
            String centerName,
            String customerName,
            String extension) {
        return build(practice, savedAt, centerName, customerName, extension, null);
    }

    /** fileType이 EMA_COMMENT_RECORD이면 파일명에 _comment 접미사 */
    public static String build(
            boolean practice,
            LocalDateTime savedAt,
            String centerName,
            String customerName,
            String extension,
            String fileType) {
        String prefix = practice ? "test" : "live";
        String timestamp = savedAt.format(TIMESTAMP);
        String center = sanitizePathSegment(centerName, "센터");
        String name = sanitizePathSegment(customerName, "고객");
        String ext = normalizeExtension(extension);
        String suffix = "EMA_COMMENT_RECORD".equals(fileType) ? "_comment" : "";
        return prefix + "_" + timestamp + "_" + center + "_" + name + suffix + ext;
    }

    public static String sanitizePathSegment(String value, String fallback) {
        if (value == null || value.isBlank()) {
            return fallback;
        }
        return value.trim().replaceAll("[\\\\/:*?\"<>|\\s]+", "_");
    }

    private static String normalizeExtension(String extension) {
        if (extension == null || extension.isBlank()) {
            return ".wav";
        }
        return extension.startsWith(".") ? extension : "." + extension;
    }
}
