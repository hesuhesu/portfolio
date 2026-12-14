package com.healingsam.angeljournal.user.medicine.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MedicineModifyReq {

    @Schema(hidden = true)
    private Integer oid;

    @Schema(description = "약칭")
    private String abbrName = "";

    @Schema(description = "1회 사용량 (단위 제외)")
    private BigDecimal usingAmount;

    @Schema(description = "단위")
    @NotBlank(message = "단위를 선택해주세요.")
    private String unit;

    @Schema(description = "사용기한 1")
//    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String expireDate1;

    @Schema(description = "사용기한 2")
//    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String expireDate2;

    @Schema(description = "증상계통 코드 목록", example = "['A','D']")
    @NotEmpty
    private List<String> symptomCategoryCodeList;

    @Schema(description = "상세증상 base oid 목록", example = "[1,2,3]")
    private List<Integer> symptomBaseOidList;

    @Schema(description = "상세증상 이름 목록", example = "[1,2,3]")
    private List<String> symptomBaseNameList;
}
