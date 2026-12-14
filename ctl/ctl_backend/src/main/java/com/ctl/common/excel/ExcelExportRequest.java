package com.ctl.common.excel;

import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ExcelExportRequest<T> {

    private final String sheetName;
    private final String fileName;
    private final List<ExcelColumn<T>> columns;
    private final List<T> rows;
}
