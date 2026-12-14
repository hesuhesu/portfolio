package com.healingsam.angeljournal.user.diary.log.dto.res;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TreatmentHistoryRes {

    @Schema(description = "구분자 (S: 학생, W: 교직원)")
    private String flag;

    @Schema(description = "환자 oid")
    private Integer patientOid;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "환자 이름 (복호화)")
    private String name;

    @Schema(description = "성별 (M/F)")
    private String gender;

    @Schema(description = "보건실 관리대상 여부 (Y/N)")
    private String tocareYn;

    @Schema(description = "특수교육대상 여부 (Y/N)")
    private String specialYn;

    @Schema(description = "건강 상태")
    private String healthMemo;

    @Schema(description = "주의사항")
    private String caution;

    @Schema(description = "맞춤처방 등록 여부")
    private YN myTreatmentYn;

    @Schema(description = "개인 번호")
    private String no;

    @Schema(description = "치료 기록 목록")
    @Builder.Default
    private List<DiaryLogSummaryRes> treatmentHistory = new ArrayList<>();
}
