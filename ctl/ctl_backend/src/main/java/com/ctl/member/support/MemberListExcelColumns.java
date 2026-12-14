package com.ctl.member.support;

import com.ctl.common.excel.ExcelColumn;
import com.ctl.member.dto.res.MemberListItemRes;
import java.util.List;

public final class MemberListExcelColumns {

    public static final String SHEET_NAME = "사용자목록";
    public static final String FILE_NAME = "사용자목록.xlsx";

    private static final List<ExcelColumn<MemberListItemRes>> COLUMNS = List.of(
            ExcelColumn.of("아이디", MemberListItemRes::getLoginId),
            ExcelColumn.of("이름", MemberListItemRes::getName),
            ExcelColumn.of("이메일", MemberListItemRes::getEmail),
            ExcelColumn.of("부서", MemberListItemRes::getDepartment),
            ExcelColumn.of("직책", MemberListItemRes::getPosition),
            ExcelColumn.of("상태", row -> row.getStatus() != null ? row.getStatus().name() : "")
    );

    private MemberListExcelColumns() {
    }

    public static List<ExcelColumn<MemberListItemRes>> columns() {
        return COLUMNS;
    }
}
