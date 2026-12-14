package com.straumann.common.file.pdf;

public class PdfFormatter {
    public static String nvl(Object val) {
        return val == null ? "" : val.toString();
    }

    public static String formatNumber(Number num) {
        if (num == null) return "";
        return String.format("%,d", num.longValue());
    }
}
