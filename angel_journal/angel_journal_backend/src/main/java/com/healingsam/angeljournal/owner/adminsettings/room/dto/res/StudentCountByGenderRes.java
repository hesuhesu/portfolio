package com.healingsam.angeljournal.owner.adminsettings.room.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "학생 수 - 성별 조회 응답")
public class StudentCountByGenderRes {

    @Schema(description = "남학생 수", example = "45")
    private Integer maleCount;

    @Schema(description = "여학생 수", example = "38")
    private Integer femaleCount;
}
