package com.healingsam.angeljournal.owner.adminsettings.room.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "보건실 이용현황 대상별 그룹 데이터")
public class AdminRoomTargetGroupRes {

    @Schema(description = "대상 구분 (유치원, 초등, 중등, 고등, 특수반, 요양호, 교직원, 산업체)", example = "중등")
    private String targetType;

    @Schema(description = "성별별 통계 데이터 (M, F, 계 등)")
    private List<AdminRoomGenderDataRes> data;
}
