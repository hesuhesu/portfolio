package com.healingsam.angeljournal.user.symptom.dto.res;

import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SymptomListRes {

    private String symptomCategory;
    private String symptomCategoryCode;
    private Integer schoolOid;
    public List<SymptomList> list = new ArrayList<>();

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class SymptomList {

        private Integer oid;
        private Integer orderNum;
        private String symptom;
    }
}
