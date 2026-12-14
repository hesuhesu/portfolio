package com.healingsam.angeljournal.user.admin.medical.survey.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class AdminMedicalSurveyRes {

    @Schema(description = "문진표 질문관리 oid")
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

    @Schema(description = "4번 질문 객관식 옵션 목록")
    @Builder.Default
    private List<AdminMedicalSurveyOptionRes> no4Options = new ArrayList<>();

    @Schema(description = "4번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no4UseYn;

    @Schema(description = "5번 질문 형태(0: 객관식, 1: 주관식)")
    private Integer no5Type;

    @Schema(description = "5번 질문 내용")
    private String no5Question;

    @Schema(description = "5번 질문 객관식 옵션 목록")
    @Builder.Default
    private List<AdminMedicalSurveyOptionRes> no5Options = new ArrayList<>();

    @Schema(description = "5번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no5UseYn;

    @Schema(description = "6번 질문 형태(0: 객관식, 1: 주관식)")
    private Integer no6Type;

    @Schema(description = "6번 질문 내용")
    private String no6Question;

    @Schema(description = "6번 질문 객관식 옵션 목록")
    @Builder.Default
    private List<AdminMedicalSurveyOptionRes> no6Options = new ArrayList<>();

    @Schema(description = "6번 질문 사용 여부(N: 미사용, Y: 사용)")
    private Character no6UseYn;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "전학년 사용 여부 데이터")
    private String usingDetail;

    @Schema(hidden = true)
    @JsonIgnore
    private String usingDetailJson;
}