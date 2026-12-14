package com.healingsam.angeljournal.owner.adminsettings.school.dto.req;

import com.healingsam.angeljournal.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@EqualsAndHashCode(callSuper = true)
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class AdminSchoolSearchReq extends PaginationReq {

    @Schema(description = "통합 검색어 (학교명/사업자번호)", example = "희수중학교")
    private String keyword;
    
}
