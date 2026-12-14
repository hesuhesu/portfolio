package com.healingsam.angeljournal.user.statistics.all.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SymptomDetailRankRes {

    @JsonIgnore
    private String symptomCategoryCode;
    private String symptom;
    private int cnt;
}
