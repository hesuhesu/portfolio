package com.ctl.company.support;

import java.util.List;
import java.util.Map;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PartMasterExcelParseResult {

    /** 엑셀 데이터 행 목록. 각 행은 columnDefId -> cell value */
    private final List<Map<Long, String>> rows;
}
