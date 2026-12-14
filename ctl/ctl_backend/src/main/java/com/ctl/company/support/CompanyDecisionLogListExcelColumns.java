package com.ctl.company.support;

import com.ctl.common.excel.ExcelColumn;
import com.ctl.company.dto.res.DecisionLogListItemRes;
import java.util.List;

public final class CompanyDecisionLogListExcelColumns {

    public static final String SHEET_NAME = "판단로그목록";
    public static final String FILE_NAME = "판단로그목록.xlsx";

    private static final List<ExcelColumn<DecisionLogListItemRes>> COLUMNS = List.of(
            ExcelColumn.of("판단로그 ID", DecisionLogListItemRes::getLogId),
            ExcelColumn.of("관련 INV", DecisionLogListItemRes::getInv),
            ExcelColumn.of("내용", DecisionLogListItemRes::getContent),
            ExcelColumn.of("작성자", DecisionLogListItemRes::getAuthor),
            ExcelColumn.of("작성일시", DecisionLogListItemRes::getCreatedAt)
    );

    private CompanyDecisionLogListExcelColumns() {
    }

    public static List<ExcelColumn<DecisionLogListItemRes>> columns() {
        return COLUMNS;
    }
}
