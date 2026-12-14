package com.healingsam.angeljournal.user.diary.log.dto.res;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;

@Data
@Builder
public class DiaryLogStatisticRes {

    @JsonProperty(value = "mCount")
    private Integer mCount;
    @JsonProperty(value = "fCount")
    private Integer fCount;
}
