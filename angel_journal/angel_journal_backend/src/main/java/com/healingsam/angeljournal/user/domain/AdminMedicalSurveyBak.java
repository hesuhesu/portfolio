package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurveyRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class AdminMedicalSurveyBak {

    private Integer oid;

    @Schema(description = "1학년 사용 여부(N: 미사용, Y: 사용)")
    private Character grade1UseYn;

    @Schema(description = "2학년 사용 여부(N: 미사용, Y: 사용)")
    private Character grade2UseYn;

    @Schema(description = "3학년 사용 여부(N: 미사용, Y: 사용)")
    private Character grade3UseYn;

    @Schema(description = "4학년 사용 여부(N: 미사용, Y: 사용)")
    private Character grade4UseYn;

    @Schema(description = "5학년 사용 여부(N: 미사용, Y: 사용)")
    private Character grade5UseYn;

    @Schema(description = "6학년 사용 여부(N: 미사용, Y: 사용)")
    private Character grade6UseYn;

    @Schema(description = "1번 질문 형태(0: 객관식, 1: 주관식)")
    private Integer no1Type;

    @Schema(description = "1번 질문 내용")
    private String no1Question;

    @Schema(description = "1번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no1UseYn;

    @Schema(description = "2번 질문 형태(0: 객관식, 1: 주관식)")
    private Integer no2Type;

    @Schema(description = "2번 질문 내용")
    private String no2Question;

    @Schema(description = "2번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no2UseYn;

    @Schema(description = "3번 질문 형태(0: 객관식, 1: 주관식)")
    private Integer no3Type;

    @Schema(description = "3번 질문 내용")
    private String no3Question;

    @Schema(description = "3번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no3UseYn;

    @Schema(description = "4번 질문 형태(0: 객관식, 1: 주관식)")
    private Integer no4Type;

    @Schema(description = "4번 질문 내용")
    private String no4Question;

    @Schema(description = "4번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no4UseYn;

    @Schema(description = "5번 질문 형태(0: 객관식, 1: 주관식)")
    private Integer no5Type;

    @Schema(description = "5번 질문 내용")
    private String no5Question;

    @Schema(description = "5번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no5UseYn;

    @Schema(description = "6번 질문 형태(0: 객관식, 1: 주관식)")
    private Integer no6Type;

    @Schema(description = "6번 질문 내용")
    private String no6Question;

    @Schema(description = "6번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no6UseYn;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    public AdminMedicalSurveyRes toDTO() {
        return AdminMedicalSurveyRes.builder()
            .oid(this.oid)
            .grade1UseYn(this.grade1UseYn)
            .grade2UseYn(this.grade2UseYn)
            .grade3UseYn(this.grade3UseYn)
            .grade4UseYn(this.grade4UseYn)
            .grade5UseYn(this.grade5UseYn)
            .grade6UseYn(this.grade6UseYn)
            .no1Type(this.no1Type)
            .no1Question(this.no1Question)
            .no1UseYn(this.no1UseYn)
            .no2Type(this.no2Type)
            .no2Question(this.no2Question)
            .no2UseYn(this.no2UseYn)
            .no3Type(this.no3Type)
            .no3Question(this.no3Question)
            .no3UseYn(this.no3UseYn)
            .no4Type(this.no4Type)
            .no4Question(this.no4Question)
            .no4UseYn(this.no4UseYn)
            .no5Type(this.no5Type)
            .no5Question(this.no5Question)
            .no5UseYn(this.no5UseYn)
            .no6Type(this.no6Type)
            .no6Question(this.no6Question)
            .no6UseYn(this.no6UseYn)
            .registDt(this.registDt)
            .updateDt(this.updateDt)
            .schoolOid(this.schoolOid)
            .build();
    }
}