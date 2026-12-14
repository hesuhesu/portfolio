package com.healingsam.angeljournal.user.diary.log.dto.res;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.diary.log.file.dto.res.DiaryLogFileRes;
import com.healingsam.angeljournal.user.health.management.method.dto.res.HealthManagementMethodRes;
import com.healingsam.angeljournal.user.health.room.pass.dto.res.HealthRoomPassRes;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomInfoRes;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentInfoRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DiaryLogSummaryRes {

    @Schema(description = "diary_log(치료이력) oid")
    private Integer oid;

    @Schema(description = "일지 oid")
    private Integer diaryOid;

    @Schema(description = "치료 일시 (입실 시간)")
    private String lTime;

    @Schema(description = "퇴실 시간")
    private String exitTime;

    @Schema(description = "치료 담당자명")
    private String treater;

    @Schema(description = "치료 등록일자")
    private String registDt;

    @Schema(description = "날짜")
    private String date;

    @Schema(description = "건강 상태")
    private String healthMemo;

    @Schema(description = "주의사항")
    private String caution;

    @Schema(description = "요보호 여부")
    private YN tocareYn;

    @Schema(description = "특수 여부")
    private YN specialYn;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "증상 리스트")
    private List<SymptomInfoRes> symptomList;

    @Schema(description = "증상 리스트 string")
    private String symptoms;

    @Schema(description = "처치 리스트")
    private List<TreatmentInfoRes> treatmentList;

    @Schema(description = "처리 리스트 string")
    private String treatments;

    @Schema(description = "이미지 목록")
    private List<DiaryLogFileRes> imageList;

    @Schema(description = "보건실 입실 확인증 정보")
    private HealthRoomPassRes healthRoomPass;

    @Schema(description = "건강관리쪽지 정보")
    private HealthManagementMethodRes healthManagementMethod;
    
    @Schema(description = "순서")
    private Integer orderNo;

    @Schema(description = "맞춤처방 등록 여부")
    private YN myTreatmentYn;
}
