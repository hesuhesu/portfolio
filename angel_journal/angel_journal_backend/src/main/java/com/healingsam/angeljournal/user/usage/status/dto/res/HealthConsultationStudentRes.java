package com.healingsam.angeljournal.user.usage.status.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class HealthConsultationStudentRes {

    @Schema(description = "일지 기록 oid")
    private Integer diaryLogOid;

    @Schema(description = "학생(S) / 교직원(W) 플래그")
    private String flag;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "일자")
    private LocalDateTime date;

    @Schema(description = "성별")
    private String gender;

    @Schema(description = "증상 목록")
    private String symptom;

    @Schema(description = "처치 코드 목록")
    private String treatCd;

    @Schema(description = "처치 내용 목록")
    private String treatment;

    @Schema(description = "특수 여부")
    private String specialYn;

    @Schema(description = "요보호 여부")
    private String tocareYn;

    @Schema(description = "PDF 파일 oid")
    private Integer healthConsultationCardFileOid;

    @Schema(description = "건상상담 카드 oid")
    private Integer healthConsultationCardOid;

    @Schema(description = "건강상태")
    private String healthMemo;

    @Schema(description = "주의사항")
    private String caution;

    @Schema(description = "학생 번호")
    private String stdNo;
}