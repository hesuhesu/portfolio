package com.healingsam.angeljournal.user.diary.log.dto.res;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.diary.log.file.dto.res.DiaryLogFileRes;
import com.healingsam.angeljournal.user.health.management.method.dto.res.HealthManagementMethodRes;
import com.healingsam.angeljournal.user.health.room.pass.dto.res.HealthRoomPassRes;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomInfoRes;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentInfoRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.sql.Time;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;

@Data
public class MainDiaryLogRes {

    @Schema(description = "일지 로그 OID")
    private Integer oid;

    @Schema(description = "일지 OID")
    private Integer diaryOid;

    @Schema(description = "환자 OID (학생 또는 교직원)")
    private Integer patientOid;

    @Schema(description = "플래그 (S: 학생, W: 교직원)")
    private String flag;

    @Schema(description = "입실 시간 (HH:mm:ss)", example = "10:15:00")
    private String lTime;

    @Schema(description = "퇴실 시간 (HH:mm:ss)", example = "10:15:00")
    private String exitTime;

    @Schema(description = "처치자")
    private String treater;

    @Schema(description = "학년 또는 직군명", example = "2")
    private String grade;

    @Schema(description = "반 또는 직군명", example = "3")
    private String className;
    
    @Schema(description = "번호")
    private String stdNo;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "성별")
    private String gender;

    @Schema(description = "보호관리 여부")
    private String tocareYn;

    @Schema(description = "특이사항 여부")
    private String specialYn;

    @Schema(description = "날짜")
    private String date;

    @Schema(description = "건강 상태")
    private String healthMemo;

    @Schema(description = "주의사항")
    private String caution;

    @Schema(description = "맞춤처방 등록 여부")
    private YN myTreatmentYn;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "문진표 oid")
    private Integer medicalSurveyOid;

    @Schema(description = "증상 정보")
    private List<SymptomInfoRes> symptomList;

    @Schema(description = "처치 정보")
    private List<TreatmentInfoRes> treatmentList;

    @Schema(description = "이미지 목록")
    private List<DiaryLogFileRes> imageList;

    @Schema(description = "보건실 입실 확인증 정보")
    private HealthRoomPassRes healthRoomPass;

    @Schema(description = "건강관리쪽지 정보")
    private HealthManagementMethodRes healthManagementMethod;

    @Schema(description = "건강상담 카드 데이터 oid")
    private Integer healthConsultationCardOid;

    @Schema(description = "병원이송 데이터 oid")
    private Integer hospitalTransferOid;

    @Schema(description = "교직원 구분")
    private String category;
}
