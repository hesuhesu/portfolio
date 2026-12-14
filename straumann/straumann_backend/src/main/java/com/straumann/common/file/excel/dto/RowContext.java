package com.straumann.common.file.excel.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import org.apache.poi.ss.usermodel.Row;

@Getter
@AllArgsConstructor
public class RowContext {
    private Row row;
    private int rowIndex;
}
