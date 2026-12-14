package com.healingsam.angeljournal.user.school.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SchoolAffiliationRes {

    @Schema(description = "학년")
    private String grade;
    @Schema(description = "반")
    private String className;
    @Schema(description = "학년-반")
    private String classroom;
    @Schema(description = "학교 구분(K, E, M, H)")
    private String schoolSub;
}
