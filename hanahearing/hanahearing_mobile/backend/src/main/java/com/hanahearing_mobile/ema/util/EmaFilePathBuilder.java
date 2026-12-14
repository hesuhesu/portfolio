package com.hanahearing_mobile.ema.util;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

/** EMA 음성 파일 저장 디렉터리 — /ema/{yyyyMMdd}/{가맹점}/{차수}/ */
public final class EmaFilePathBuilder {

    private static final DateTimeFormatter YYYYMMDD = DateTimeFormatter.ofPattern("yyyyMMdd");

    private EmaFilePathBuilder() {
    }

    public static String buildDirectoryUrl(
            LocalDate emaDate,
            String centerName,
            int dailySequence) {
        String date = emaDate.format(YYYYMMDD);
        String center = EmaFileOrgNameBuilder.sanitizePathSegment(centerName, "센터");
        return "/ema/" + date + "/" + center + "/" + dailySequence + "/";
    }

    /** file_orgname에서 확장자 제외 stem — mo_ema_file.file_key */
    public static String toFileKey(String fileOrgName) {
        int dotIndex = fileOrgName.lastIndexOf('.');
        if (dotIndex <= 0) {
            return fileOrgName;
        }
        return fileOrgName.substring(0, dotIndex);
    }
}
