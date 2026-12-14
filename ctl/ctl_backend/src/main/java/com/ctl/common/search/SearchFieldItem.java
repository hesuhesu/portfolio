package com.ctl.common.search;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

/**
 * searchField JSON 배열의 단일 항목 (key-value).
 * 예: {"key":"deliveryNo","value":"8158"}
 */
@Getter
@Setter
public class SearchFieldItem {

    @Schema(description = "검색 컬럼 키", example = "deliveryNo")
    private String key;

    @Schema(description = "검색어 (부분 일치)", example = "815864458")
    private String value;
}
