package com.healingsam.angeljournal.user.diary.log.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SaveDiaryLogRes {

    @Schema(description = "마감된 연도 (마감 시 반환)", example = "2025")
    private String year;

    @Schema(description = "일지 OID", example = "87")
    private Integer diaryOid;

    @Schema(description = "일지 로그 OID", example = "125")
    private Integer diarylogOid;

    @Schema(description = "학생/교직원/외부인 구분", example = "S")
    private String flag;

    @Schema(description = "환자(학생) OID", example = "543")
    private Integer patientOid;

    @Schema(description = "입실 시간 (HH:mm 형식)", example = "10:30")
    private String entryTime;

    @Schema(description = "퇴실 시간 (HH:mm 형식)", example = "10:30")
    private String exitTime;

    @Schema(description = "처치자 이름 (예: 보건교사명)", example = "김보건")
    private String treater;

    @Schema(description = "DB 처리 모드 (insert / update)", example = "insert")
    private String dbMode;

    @Schema(description = "환자 건강상태")
    private String healthMemo;

    @Schema(description = "환자 주의사항")
    private String caution;
}
