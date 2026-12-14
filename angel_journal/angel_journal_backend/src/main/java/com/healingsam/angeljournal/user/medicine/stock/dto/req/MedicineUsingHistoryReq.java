package com.healingsam.angeljournal.user.medicine.stock.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import lombok.Data;

@Data
public class MedicineUsingHistoryReq {

    @Schema(hidden = true)
    private Integer medicineOid;

    @Schema(description = "시작 날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String startDate;

    @Schema(description = "끝 날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String endDate;
}