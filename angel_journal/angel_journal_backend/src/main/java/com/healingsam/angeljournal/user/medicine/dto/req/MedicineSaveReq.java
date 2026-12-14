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
public class MedicineSaveReq {

    @NotNull
    private Integer schoolOid;

    @Schema(description = "천사방 의약품 oid (String)")
    @NotBlank
    private String bang1004ItemOid;

    @Schema(description = "약칭")
    @NotBlank(message = "약칭을 입력해주세요.")
    private String abbrName;

    @Schema(description = "1회 사용량 (단위 제외)")
//    @NotNull(message = "1회 사용량을 입력해주세요.")
    private BigDecimal usingAmount;

    @Schema(description = "단위")
    @NotBlank(message = "단위를 선택해주세요.")
    private String unit;

    @Schema(description = "사용기한 1")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
//    @NotBlank(message = "사용기한을 모두 선택해주세요.")
    private String expireDate1;

    @Schema(description = "사용기한 2")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
//    @NotBlank(message = "사용기한을 모두 선택해주세요.")
    private String expireDate2;

    @Schema(description = "증상계통 코드 목록", example = "['A','D']")
    @NotEmpty
    private List<String> symptomCategoryCodeList;

    @Schema(description = "상세증상 base oid 목록", example = "[1,2,3]")
    private List<Integer> symptomBaseOidList;

    @Schema(description = "상세증상 이름 목록", example = "[1,2,3]")
    private List<String> symptomBaseNameList;
}
