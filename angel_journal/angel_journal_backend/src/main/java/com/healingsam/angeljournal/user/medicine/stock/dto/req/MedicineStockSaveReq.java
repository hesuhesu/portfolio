package com.healingsam.angeljournal.user.medicine.stock.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicineStockSaveReq {

    @Schema(description = "의약품 재고 정보 oid")
    private Integer idx;

    @Schema(description = "의약품 oid")
    @NotNull
    private Integer medicineOid;

    @Schema(description = "수량")
    @NotNull(message = "수량을 입력해주세요.")
    private BigDecimal qtty;

    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    @NotBlank(message = "날짜를 선택해주세요.")
    private String date;

    @Schema(description = "재고보정: C, 구매: P")
    @NotNull
    private StockType type;

    private String note;

    @Getter
    @RequiredArgsConstructor
    public static enum StockType {
        P("구매"), C("보정");

        private final String desc;
    }
}
