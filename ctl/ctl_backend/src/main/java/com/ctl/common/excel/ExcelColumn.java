package com.ctl.common.excel;

import java.util.function.Function;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class ExcelColumn<T> {

    private final String header;
    private final Function<T, Object> valueExtractor;

    public static <T> ExcelColumn<T> of(String header, Function<T, Object> valueExtractor) {
        return new ExcelColumn<>(header, valueExtractor);
    }

    public String extract(T row) {
        Object value = valueExtractor.apply(row);
        return value != null ? String.valueOf(value) : "";
    }
}
