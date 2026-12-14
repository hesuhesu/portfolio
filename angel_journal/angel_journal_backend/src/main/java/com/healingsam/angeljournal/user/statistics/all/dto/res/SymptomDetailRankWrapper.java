package com.healingsam.angeljournal.user.statistics.all.dto.res;

import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SymptomDetailRankWrapper {

    private String symptomCategoryCode;
    private String symptomCategoryName;
    private List<SymptomDetailRankRes> list;
}
