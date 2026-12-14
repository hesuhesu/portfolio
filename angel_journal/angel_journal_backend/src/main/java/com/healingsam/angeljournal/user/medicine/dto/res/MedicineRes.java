package com.healingsam.angeljournal.user.medicine.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicineRes {

    @Schema(description = "의약품 oid")
    private Integer oid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "의약품 고유 코드")
    private String drugCode;

    @Schema(description = "이름")
    private String drugName;

    @Schema(description = "약칭")
    private String abbrName;

    @Schema(description = "1회 사용량")
    private String qttyDose;

    @Schema(description = "단위")
    private String unitDose;

    @Schema(description = "계통", hidden = true)
    private String categories;

    @Schema(description = "천사방 의약품 상품 PK")
    private String bang1004ItemOid;

    @Schema(description = "링크")
    private String url;

    @Schema(description = "용법 및 용량")
    private String usage;

    @Schema(description = "효능 효과")
    private String effect;

    @Schema(description = "보관 방법")
    private String storeMethod;

    @Schema(description = "제조사")
    private String maker;

    @Schema(description = "구분")
    private String type;

    @Schema(description = "사용 증상계통 목록")
    private List<String> symptomCategoryList;

    @Schema(description = "사용 증상계통 목록 (New)")
    private List<SymptomInfo> symptomCategoryInfo;

    @Schema(description = "사용기한 1")
    private String expireDate1;

    @Schema(description = "사용기한 2")
    private String expireDate2;

    @Schema(description = "구분/형태")
    private String form;

    @Schema(hidden = true)
    @JsonIgnore
    private String sympCatcode;

    @Schema(hidden = true)
    private String sympDetailOids;

    @Schema(hidden = true)
    @JsonIgnore
    private String sympDetailNames;

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class SymptomInfo {

        private String symptomCategory;
        private String symptomCategoryCode;
    }
}
