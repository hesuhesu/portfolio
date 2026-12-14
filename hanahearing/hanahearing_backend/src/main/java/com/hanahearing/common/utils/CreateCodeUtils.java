package com.hanahearing.common.utils;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class CreateCodeUtils {
    public static String createDateIndexCode(String domain, int franchiseId, int index) {
        LocalDate today = LocalDate.now();
        String dateStr = today.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String indexStr = String.format("%03d", index); // 3자리, 앞에 0 채움
        return domain + franchiseId + "_" + dateStr + "_" + indexStr;
    }
}
