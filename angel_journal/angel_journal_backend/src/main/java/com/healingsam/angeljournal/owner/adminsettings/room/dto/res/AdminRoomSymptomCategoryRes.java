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
@Schema(description = "증상 카테고리 정보")
public class AdminRoomSymptomCategoryRes {

    @Schema(description = "증상 카테고리 코드 (A, B, C, ...)", example = "A")
    private String code;

    @Schema(description = "증상 카테고리명 (외상, 두통, 호흡기계 등)", example = "외상")
    private String codeValue;
}
