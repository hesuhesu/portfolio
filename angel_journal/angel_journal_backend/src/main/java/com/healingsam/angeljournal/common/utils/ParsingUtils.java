package com.healingsam.angeljournal.common.utils;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import org.apache.ibatis.parsing.ParsingException;

public class ParsingUtils {
    // NOTE : jackson의 ObjectMapper가 객체의 형태에 맞게 파싱, 제네릭으로 객체마다 다른처리
    public static <T> T parseJsonToObject(String str, Class<T> clazz) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            return objectMapper.readValue(str, clazz);
        } catch (Exception e) {
            throw new ParsingException("Json을 Object로 변환하는");
        }
    }

    public static String toJsonString(Object obj) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            return objectMapper.writeValueAsString(obj);
        } catch (JsonProcessingException e) {
            throw new ParsingException("Json을 String으로 변환하는");
        }
    }

    public static Long extractOrdersId(String orderNumber) {
        if (orderNumber == null || !orderNumber.startsWith("ORD-")) {
            throw new ParsingException("orderNumber가 null이거나 문자열 데이터에 ORD-로 시작하는 문자열이 없기 때문에");
        }

        String[] parts = orderNumber.split("-");

        if (parts.length < 3) {
            throw new ParsingException("orderNumber의 hyphen의 갯수가 일치하지 않기 때문에");
        }

        try {
            return Long.parseLong(parts[parts.length - 1]);
        } catch (NumberFormatException e) {
            throw new ParsingException("orderNumber의 orders_id 부분이 숫자 형식이 아니기 때문에");
        }
    }

    public static List<Long> extractPostpaidIds(String orderNumber) {
        if (orderNumber == null || !orderNumber.startsWith("PSP-")) {
            throw new ParsingException("orderNumber가 null이거나 PSP-로 시작하지 않습니다.");
        }

        String[] parts = orderNumber.split("-");

        if (parts.length < 3) {
            throw new ParsingException("orderNumber 형식이 잘못되었습니다. 하이픈(-)이 2개 이상 있어야 합니다.");
        }

        String idPart = parts[2]; // "101_102_103"

        try {
            return Arrays.stream(idPart.split("_"))
                    .map(Long::parseLong)
                    .collect(Collectors.toList());
        } catch (NumberFormatException e) {
            throw new ParsingException("orderNumber의 ID 부분이 숫자 형식이 아닙니다.");
        }
    }
}
