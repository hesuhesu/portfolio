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
@Schema(description = "보건실 이용현황 검색 전체 응답")
public class AdminRoomSearchWrapperRes {

    @Schema(description = "증상 카테고리 목록 (테이블 헤더용)")
    private List<AdminRoomSymptomCategoryRes> symptomCategories;

    @Schema(description = "통계 데이터 (대상별 그룹화)")
    private List<AdminRoomTargetGroupRes> data;

    @Schema(description = "합계 (남/여/계)")
    private List<AdminRoomGenderDataRes> summary;

    @Schema(description = "학교수 (보건실 이용 기록 기준)", example = "10")
    private Integer schoolCount;

    @Schema(description = "학생수(남) (보건실 이용 기록 기준)", example = "45")
    private Integer maleStudentCount;

    @Schema(description = "학생수(여) (보건실 이용 기록 기준)", example = "38")
    private Integer femaleStudentCount;

    private boolean useGender;
}
