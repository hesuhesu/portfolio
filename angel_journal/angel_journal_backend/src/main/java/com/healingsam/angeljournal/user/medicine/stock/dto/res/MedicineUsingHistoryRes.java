package com.healingsam.angeljournal.user.medicine.stock.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.List;
import lombok.Data;

@Data
public class MedicineUsingHistoryRes {

    @Schema(description = "약품 이름")
    private String drugName;

    @Schema(description = "약칭")
    private String abbrName;

    @Schema(description = "사용 날짜")
    private String date;

    @Schema(description = "단위")
    private String unitDose;

    @Schema(description = "1회 사용량")
    private BigDecimal qttyDose;

    @Schema(description = "사용 횟수")
    private int count;
}