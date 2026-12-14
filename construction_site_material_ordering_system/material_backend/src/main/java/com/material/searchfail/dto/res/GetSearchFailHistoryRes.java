package com.material.searchfail.dto.res;

import com.material.common.TotalCountRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetSearchFailHistoryRes extends TotalCountRes {
    @Schema(description = "실패한 검색 키워드")
    private String failKeyword;
    @Schema(description = "검색일시")
    private LocalDateTime searchDateTime;
    @Schema(description = "검색자 이름")
    private String searcherName;
    @Schema(description = "검색자 전화번호")
    private String searcherPhoneNumber;
    @Schema(description = "현장 코드")
    private String siteCode;
}
