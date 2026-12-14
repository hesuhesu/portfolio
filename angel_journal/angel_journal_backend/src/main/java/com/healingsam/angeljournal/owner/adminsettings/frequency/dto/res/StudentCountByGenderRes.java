package com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 성별 학생 수 응답 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "성별 학생 수")
public class StudentCountByGenderRes {

    @Schema(description = "남학생 수", example = "1250")
    private Integer maleCount;

    @Schema(description = "여학생 수", example = "1180")
    private Integer femaleCount;
}
