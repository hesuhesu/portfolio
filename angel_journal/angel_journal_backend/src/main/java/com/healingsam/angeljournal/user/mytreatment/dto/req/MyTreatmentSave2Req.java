package com.healingsam.angeljournal.user.mytreatment.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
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
public class MyTreatmentSave2Req {

    @Schema(description = "학교 OID")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "맞춤처방 목록")
    @NotEmpty(message = "등록할 맞춤 처방을 추가해주세요.")
    private List<Info> list = new ArrayList<>();


    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Info {

        @Schema(description = "증상계통 코드", example = "A")
        @NotEmpty(message = "증상 계통이 누락되었습니다.")
        private List<String> symptomCategoryCode = new ArrayList<>();

        @Schema(description = "맞춤처방 그룹 번호", example = "10")
        private String treatNo;

        @Schema(description = "순서 변경 여부")
        private Boolean reorderModified;

        @Schema(description = "상세 증상 목록", example = "['두통', '복통']")
        @NotEmpty(message = "상세 증상을 선택해주세요.")
        private List<SymptomInfo> symptomList = new ArrayList<>();

        @Schema(description = "처치 목록")
        @NotEmpty(message = "상세 증상을 선택해주세요.")
        private List<TreatmentInfo> treatmentList = new ArrayList<>();
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SymptomInfo {

        @Schema(description = "증상 내용")
        @NotBlank(message = "증상을 선택해주세요.")
        private String symptom;

        @Schema(description = "증상계통 코드", example = "A")
        @NotBlank(message = "증상계통을 선택해주세요.")
        private String symptomCategoryCode;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TreatmentInfo {

        @Schema(description = "처치 내용(or 의약품 이름)")
        @NotBlank(message = "처치 정보(treatment)가 누락되었습니다.")
        private String treatment;

        @Schema(description = "처치 코드(의약품이 아닌 경우)", example = "A")
        private String treatmentCode;

        @Schema(description = "의약품 oid(처치가 의약품인 경우)")
        private Integer medicineOid;
    }
}
