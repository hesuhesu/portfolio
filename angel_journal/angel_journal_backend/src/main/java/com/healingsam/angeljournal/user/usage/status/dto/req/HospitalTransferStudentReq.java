package com.healingsam.angeljournal.user.usage.status.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class HospitalTransferStudentReq {

    @Schema(description = "학교 oid")
    @NotNull
    private Integer schoolOid;

    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String startDate;

    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String endDate;

    private String grade;

    private String className;

    @Schema(hidden = true)
    private String originSchoolSub;

    private SchoolSubType schoolSub;

    private String name;
}