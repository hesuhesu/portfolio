package com.healingsam.angeljournal.user.bang1004.dto.req;

import com.healingsam.angeljournal.user.bang1004.enums.ItemType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DrugItemReq {

    @Schema(description = "검색 키워드 / 자음 키워드(null 이면 전체)", examples = {"ㄱ", "후시"})
    private String keyword;

    @Schema(description = "검색 조건 (ALL: 전체, DRUG: 의약품, QUASI: 의약외품)", allowableValues = {"ALL",
        "DRUG", "QUASI"})
    @NotNull
    private ItemType type;

    @Schema(description = "학교 OID (등록 여부 확인용)")
    private Integer schoolOid;

    private Boolean isChoseong;

    private String startStr;

    private String endStr;
}
