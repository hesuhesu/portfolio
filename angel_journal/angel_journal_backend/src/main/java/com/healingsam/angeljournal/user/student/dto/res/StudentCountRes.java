package com.healingsam.angeljournal.user.student.dto.res;

import com.healingsam.angeljournal.common.enums.GenderType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentCountRes {

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "성별 (M/F)")
    private String gender;

    @Schema(description = "인원 수")
    private Integer cnt;
}
