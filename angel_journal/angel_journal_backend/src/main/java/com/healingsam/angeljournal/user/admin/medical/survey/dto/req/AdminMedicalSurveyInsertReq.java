package com.healingsam.angeljournal.user.admin.medical.survey.dto.req;

import com.healingsam.angeljournal.common.enums.YND;
import com.healingsam.angeljournal.user.domain.AdminMedicalSurvey;
import com.healingsam.angeljournal.user.domain.AdminMedicalSurveyOption;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminMedicalSurveyInsertReq {

    @Schema(hidden = true)
    private Integer oid;

    @Schema(description = "1학년 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "1학년 사용 여부를 선택해주세요.")
    private YND grade1UseYn;

    @Schema(description = "2학년 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "2학년 사용 여부를 선택해주세요.")
    private YND grade2UseYn;

    @Schema(description = "3학년 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "3학년 사용 여부를 선택해주세요.")
    private YND grade3UseYn;

    @Schema(description = "4학년 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "4학년 사용 여부를 선택해주세요.")
    private YND grade4UseYn;

    @Schema(description = "5학년 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "5학년 사용 여부를 선택해주세요.")
    private YND grade5UseYn;

    @Schema(description = "6학년 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "6학년 사용 여부를 선택해주세요.")
    private YND grade6UseYn;

    @Schema(description = "4번 질문 형태(0: 객관식, 1: 주관식)")
    @NotNull(message = "4번 질문 형식을 선택해주세요.")
    private Integer no4Type;

    @Schema(description = "4번 질문 내용")
    private String no4Question;

    @Schema(description = "4번 질문 옵션 목록")
    @Valid
    private List<@Valid Option> no4Options;

    @Schema(description = "4번 질문 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "4번 질문 사용 여부를 선택해주세요.")

    private YND no4UseYn;

    @Schema(description = "5번 질문 형태(0: 객관식, 1: 주관식)")
    @NotNull(message = "5번 질문 형식을 선택해주세요.")
    private Integer no5Type;

    @Schema(description = "5번 질문 내용")
    private String no5Question;

    @Schema(description = "5번 질문 옵션 목록")
    @Valid
    private List<@Valid Option> no5Options;

    @Schema(description = "5번 질문 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "5번 질문 사용 여부를 선택해주세요.")

    private YND no5UseYn;

    @Schema(description = "6번 질문 형태(0: 객관식, 1: 주관식)")
    @NotNull(message = "6번 질문 형식을 선택해주세요.")
    private Integer no6Type;

    @Schema(description = "6번 질문 내용")
    private String no6Question;

    @Schema(description = "6번 질문 옵션 목록")
    @Valid
    private List<@Valid Option> no6Options;

    @Schema(description = "6번 질문 사용 여부(N: 미사용, Y: 사용)")
    @NotNull(message = "6번 질문 사용 여부를 선택해주세요.")

    private YND no6UseYn;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Data
    @Schema(description = "객관식 문항 옵션")
    public static class Option {

        @Schema(description = "문진표 질문 번호(4~6)")
        @Min(value = 4, message = "문진표 질문은 4~6번만 추가/수정이 가능합니다.")
        @Max(value = 6, message = "문진표 질문은 4~6번만 추가/수정이 가능합니다.")
        private Integer surveyNumber;

        @Schema(description = "옵션 번호(1~")
        @NotNull(message = "옵션 번호 입력은 필수입니다.")
        @Min(1)
        private Integer order;

        @Schema(description = "옵션 문항 내용")
        @NotBlank(message = "옵션 문항 내용 입력은 필수입니다.")
        private String content;

        public AdminMedicalSurveyOption toEntity(int adminMedicalSurveyOid) {
            return AdminMedicalSurveyOption.builder()
                .adminMedicalSurveyOid(adminMedicalSurveyOid)
                .content(this.content).surveyNumber(this.surveyNumber).order(this.order).build();
        }
    }

//    public AdminMedicalSurvey toEntity() {
//        return AdminMedicalSurvey.builder()
//            .grade1UseYn(this.grade1UseYn.getCharCode())
//            .grade2UseYn(this.grade2UseYn.getCharCode())
//            .grade3UseYn(this.grade3UseYn.getCharCode())
//            .grade4UseYn(this.grade4UseYn.getCharCode())
//            .grade5UseYn(this.grade5UseYn.getCharCode())
//            .grade6UseYn(this.grade6UseYn.getCharCode())
//            // 기본 질문 (1~3번)
//            .no1UseYn('Y')
//            .no1Type(0)
//            .no1Question("어디가 아픈가요?")
//            .no2UseYn('Y')
//            .no2Type(0)
//            .no2Question("언제부터 아팠나요?")
//            .no3UseYn('Y')
//            .no3Type(1)
//            .no3Question("얼마나 아픈가요? (1~10까지 통증척도 표시)")
//            // 요청 DTO 기반 필드 (4~6번 질문)
//            .no4Type(this.no4Type)
//            .no4Question(this.no4Question)
//            .no4UseYn(this.no4UseYn.getCharCode())
//            .no5Type(this.no5Type)
//            .no5Question(this.no5Question)
//            .no5UseYn(this.no5UseYn.getCharCode())
//            .no6Type(this.no6Type)
//            .no6Question(this.no6Question)
//            .no6UseYn(this.no6UseYn.getCharCode())
//            .schoolOid(this.schoolOid)
//            .build();
//    }
}
