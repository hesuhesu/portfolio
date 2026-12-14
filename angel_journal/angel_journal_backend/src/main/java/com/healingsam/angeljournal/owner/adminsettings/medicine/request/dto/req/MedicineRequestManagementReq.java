package com.healingsam.angeljournal.owner.adminsettings.medicine.request.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicineRequestManagementReq {

    @Schema(description = "진행사항 리스트(0: 접수, 1: 진행, 2: 승인, 3: 반려)")
    private List<@Valid @Min(0) @Max(3) Integer> state = new ArrayList<>();

    @Schema(description = "조회 시작날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String startDate;

    @Schema(description = "조회 시작날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String endDate;

    @Schema(description = "검색어")
    private String keyword;
}
