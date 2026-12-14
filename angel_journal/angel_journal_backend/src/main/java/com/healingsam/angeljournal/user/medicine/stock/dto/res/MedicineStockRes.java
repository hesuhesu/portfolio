package com.healingsam.angeljournal.user.medicine.stock.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.List;
import lombok.Data;

@Data
public class MedicineStockRes {

    @Schema(description = "약품 oid")
    private Integer medicineOid;

    @Schema(description = "천사방 약품 oid")
    private String bang1004ItemOid;

    @Schema(description = "약품 이름")
    private String drugName;

    @Schema(description = "약품 약칭")
    private String abbrName;

    @Schema(description = "사용 증상 계통 코드 목록")
    private List<String> symptomCategoryCodeList;

    @Schema(description = "사용 증상 계통 목록")
    private List<String> symptomCategoryList;

    @Schema(hidden = true)
    @JsonIgnore
    private String sympCatcode;

    @Schema(description = "약품 링크")
    private String url;

    @Schema(description = "단위")
    private String unitDose;

    @Schema(description = "규격")
    private String qttyDose;

    @Schema(description = "비고")
    private String memo;

    @Schema(description = "사용량")
    private BigDecimal used;

    @Schema(description = "구매량")
    private BigDecimal buy;

    @Schema(description = "재고량")
    private BigDecimal stock;

    private String expireDate1;

    private String expireDate2;

    @Schema(description = "구분")
    private String type;

    @Schema(description = "용법 및 용량")
    private String usage;

    @Schema(description = "효능 효과")
    private String effect;

    @Schema(description = "보관 방법")
    private String storeMethod;

    @Schema(description = "제조사")
    private String maker;
}