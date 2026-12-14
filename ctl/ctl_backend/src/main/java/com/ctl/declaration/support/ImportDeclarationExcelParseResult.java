package com.ctl.declaration.support;

import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ImportDeclarationExcelParseResult {

    private final int totalDataRows;
    private final List<ImportDeclarationExcelRow> rows;
}
