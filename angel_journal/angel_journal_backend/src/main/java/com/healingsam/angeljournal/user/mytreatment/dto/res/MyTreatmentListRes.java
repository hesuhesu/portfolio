package com.healingsam.angeljournal.user.mytreatment.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.user.domain.Symptom;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Stream;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MyTreatmentListRes {

    private Integer schoolOid;
    private Integer treatNo;
    private Set<String> symptomCategory;
    private Set<String> symptomCategoryCode;

    @Schema(description = "전체 필터 여부")
    private Boolean isAllFilter;

    @Schema(hidden = true)
    @JsonIgnore
    private List<Info> list;

    @Builder.Default
    private List<SymptomInfo> symptomList = new ArrayList<>();

    @Builder.Default
    private List<TreatmentInfo> treatmentList = new ArrayList<>();

    public void setDetail(List<Symptom> allSymptom) {
        for (Info info : list) {
            if (info.getTreatment() != null) {

                if (this.treatmentList == null) {
                    this.treatmentList = new ArrayList<>();
                }

                this.treatmentList.add(
                    TreatmentInfo.builder().oid(info.oid).treatment(info.getTreatment())
                        .treatmentCode(info.getTreatmentCode())
                        .medicineOid(info.getMedicineOid()).build());

                continue;
            }

            if (info.getSymptomCategoryCode() != null && info.getSymptom() == null) {

                if (this.symptomCategory == null) {
                    this.symptomCategory = new HashSet<>();
                }

                this.symptomCategory.add(Constant.SC_USED.get(info.getSymptomCategoryCode()));

                if (this.symptomCategoryCode == null) {
                    this.symptomCategoryCode = new HashSet<>();
                }

                this.symptomCategoryCode.add(info.getSymptomCategoryCode());

                continue;
            }

            if (this.symptomList == null) {
                this.symptomList = new ArrayList<>();
            }

            List<Symptom> matchedSymptom = allSymptom.stream()
                .filter(e -> e.getSymptom().equals(info.getSymptom())).toList();

            this.symptomList.add(SymptomInfo.builder().oid(info.oid).symptom(info.getSymptom())
                .symptomCategoryCode(
                    matchedSymptom.size() == 1 ? matchedSymptom.getFirst().getSympCatecode() : null)
                .symptomCategory(matchedSymptom.size() == 1 ? Constant.SC_USED.get(
                    matchedSymptom.getFirst().getSympCatecode()) : null)
                .build());
        }
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SymptomInfo {

        private Integer oid;
        private String symptom;
        private String symptomCategory;
        private String symptomCategoryCode;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TreatmentInfo {

        private Integer oid;
        private String treatment;
        private String treatmentCode;
        private Integer medicineOid;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Info {

        private Integer oid;
        private String symptomCategory;
        private String treatment;
        private String treatmentCode;
        private String symptom;
        private Integer medicineOid;
        private String symptomCategoryCode;
    }

}
