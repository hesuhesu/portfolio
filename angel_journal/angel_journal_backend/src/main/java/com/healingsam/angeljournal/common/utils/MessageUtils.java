package com.healingsam.angeljournal.common.utils;


public class MessageUtils {

    public static String noneExcelFieldMessage(int row, String name) {
        return "[" + (row + 1) + "행]의 [" + name + "]을(를) 작성해주세요.";
    }

    public static String notValidExcelFieldMessage(int row, String name) {
        return "[" + (row + 1) + "행]의 [" + name + "]이(가) 올바르지 않습니다.";
    }
}
