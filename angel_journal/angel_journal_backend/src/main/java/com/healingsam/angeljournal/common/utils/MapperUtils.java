package com.healingsam.angeljournal.common.utils;


import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import java.lang.reflect.Field;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MapperUtils<T> {

    private static final ObjectMapper mapper = new ObjectMapper();

    /**
     * 객체 → JSON 직렬화
     */
    public static String toJSON(Object object) {
        try {
            return mapper.writeValueAsString(object);
        } catch (JsonProcessingException e) {
            throw new CommonException(ExceptionCode.SERIALIZE_FAILED, e);
        }
    }

    /**
     * JSON → 객체 역직렬화
     */
    public static <T> T toObject(String json, Class<T> clazz) {
        try {
            mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
            return mapper.readValue(json, clazz);
        } catch (JsonProcessingException e) {
            throw new CommonException(ExceptionCode.DESERIALIZE_FAILED, e);
        }
    }

    public static <T> T toObject(String json, TypeReference<T> clazz) {
        try {
            mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
            return mapper.readValue(json, clazz);
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            throw new CommonException(ExceptionCode.DESERIALIZE_FAILED, e);
        }
    }

    /**
     * Map을 특정 클래스 객체로 변환
     *
     * @param map   파싱할 Map
     * @param clazz 변환할 대상 클래스
     * @return 변환된 객체
     */
    public static <T> T convertMapToObject(Map<String, Object> map, Class<T> clazz) {
        return mapper.convertValue(map, clazz);
    }
}
