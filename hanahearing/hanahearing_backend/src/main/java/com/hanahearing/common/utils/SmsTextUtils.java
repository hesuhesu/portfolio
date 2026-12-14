package com.hanahearing.common.utils;

public class SmsTextUtils {

    // TODO : sms 발송 개발 때 사용가능한 Util메소드
    public static String replacePlaceholders(String text, String customerName, String reservationDate, String reservationContent) {
        if (text == null) return null;

        for (SmsPlaceholder placeholder : SmsPlaceholder.values()) {
            switch (placeholder) {
                case CUSTOMER_NAME -> text = text.replace(placeholder.getTrigger(), customerName);
                case RESERVATION_DATE -> text = text.replace(placeholder.getTrigger(), reservationDate);
                case RESERVATION_CONTENT -> text = text.replace(placeholder.getTrigger(), reservationContent);
            }
        }

        return text;
    }


}
