package com.healingsam.angeljournal.common.utils;

import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

public class CommunityPopupMetaUtils {

    private static final String KEY_POPUP_YN = "popupYn";
    private static final String KEY_POPUP_START_AT = "popupStartAt";
    private static final String KEY_POPUP_END_AT = "popupEndAt";
    private static final String KEY_POPUP_PRIORITY = "popupPriority";

    private CommunityPopupMetaUtils() {
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PopupMeta {
        private String popupYn;
        private String popupStartAt;
        private String popupEndAt;
        private Integer popupPriority;

        public boolean isEnabled() {
            return "Y".equalsIgnoreCase(popupYn);
        }

        public boolean isActiveAt(LocalDateTime now) {
            if (!isEnabled()) {
                return false;
            }
            LocalDateTime start = parseDateTime(popupStartAt);
            LocalDateTime end = parseDateTime(popupEndAt);
            if (start != null && now.isBefore(start)) {
                return false;
            }
            if (end != null && now.isAfter(end)) {
                return false;
            }
            return true;
        }
    }

    public static String encode(String popupYn, String popupStartAt, String popupEndAt,
        Integer popupPriority) {
        String safeYn = popupYn == null || popupYn.isBlank() ? "N" : popupYn;
        String safeStart = popupStartAt == null ? "" : popupStartAt;
        String safeEnd = popupEndAt == null ? "" : popupEndAt;
        String safePriority = popupPriority == null ? "1" : String.valueOf(popupPriority);
        return KEY_POPUP_YN + "=" + safeYn + ";"
            + KEY_POPUP_START_AT + "=" + safeStart + ";"
            + KEY_POPUP_END_AT + "=" + safeEnd + ";"
            + KEY_POPUP_PRIORITY + "=" + safePriority;
    }

    public static PopupMeta parse(String contentTemp) {
        PopupMeta meta = PopupMeta.builder()
            .popupYn("N")
            .popupStartAt("")
            .popupEndAt("")
            .popupPriority(1)
            .build();
        if (contentTemp == null || contentTemp.isBlank()) {
            return meta;
        }
        String[] pairs = contentTemp.split(";");
        for (String pair : pairs) {
            String[] kv = pair.split("=", 2);
            if (kv.length != 2) {
                continue;
            }
            String key = kv[0].trim();
            String value = kv[1].trim();
            switch (key) {
                case KEY_POPUP_YN -> meta.setPopupYn(value);
                case KEY_POPUP_START_AT -> meta.setPopupStartAt(value);
                case KEY_POPUP_END_AT -> meta.setPopupEndAt(value);
                case KEY_POPUP_PRIORITY -> {
                    try {
                        meta.setPopupPriority(Integer.parseInt(value));
                    } catch (NumberFormatException ignored) {
                        meta.setPopupPriority(1);
                    }
                }
                default -> {
                }
            }
        }
        return meta;
    }

    public static LocalDateTime parseDateTime(String v) {
        if (v == null || v.isBlank()) {
            return null;
        }
        try {
            return LocalDateTime.parse(v);
        } catch (DateTimeParseException ignored) {
            return null;
        }
    }
}

