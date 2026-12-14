package com.ctl.declaration.support;

import com.ctl.common.entity.ImportDeclarationHeader;
import com.ctl.common.entity.ImportDeclarationLine;
import com.ctl.common.entity.ImportDeclarationSpec;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ImportDeclarationExcelRow {

    private final ImportDeclarationHeader header;
    private final ImportDeclarationLine line;
    private final ImportDeclarationSpec spec;
}
