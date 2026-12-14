package com.healingsam.angeljournal.user.medicine.stock.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class MedicineStockReq {


    @Schema(description = "검색어 옵션(기본값 필수)", allowableValues = {"MEDICINE, SYMPTOM", "MEMO"})
    @NotNull
    private SearchType type;

    @Schema(description = "검색어")
    private String keyword;

    @Schema(description = "출발 날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String startDate;

    @Schema(description = "도착 날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String endDate;

    @Schema(description = "학교 OID")
    @NotNull
    private Integer schoolOid;

    public static enum SearchType {
        MEDICINE, SYMPTOM, MEMO;
    }
}