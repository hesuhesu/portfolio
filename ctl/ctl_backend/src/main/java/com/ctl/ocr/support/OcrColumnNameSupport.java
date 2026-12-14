package com.ctl.ocr.support;

import java.util.Locale;

public final class OcrColumnNameSupport {

    private OcrColumnNameSupport() {
    }

    public static String toJsonKey(String columnName) {
        if (columnName == null || columnName.isBlank()) {
            return columnName;
        }

        String[] parts = columnName.trim().toLowerCase(Locale.ROOT).split("_");
        if (parts.length == 0 || parts[0].isEmpty()) {
            return columnName;
        }

        StringBuilder jsonKey = new StringBuilder(parts[0]);
        for (int i = 1; i < parts.length; i++) {
            if (parts[i].isEmpty()) {
                continue;
            }
            jsonKey.append(Character.toUpperCase(parts[i].charAt(0)));
            if (parts[i].length() > 1) {
                jsonKey.append(parts[i].substring(1));
            }
        }
        return jsonKey.toString();
    }
}
