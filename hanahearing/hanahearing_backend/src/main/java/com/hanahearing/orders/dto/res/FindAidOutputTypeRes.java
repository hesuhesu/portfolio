package com.hanahearing.orders.dto.res;

import com.hanahearing.domain.HearingAidOutput;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class FindAidOutputTypeRes {
    @Schema(description = "", example = " ")
    private Long hearingAidOutputId;

    @Schema(description = "", example = " ")
    private String outputValue;

    public static FindAidOutputTypeRes fromEntity(HearingAidOutput hearingAidOutput) {
        return FindAidOutputTypeRes.builder()
                .hearingAidOutputId(hearingAidOutput.getHearingAidOutputId())
                .outputValue(hearingAidOutput.getOutputValue())
                .build();
    }

    public static List<FindAidOutputTypeRes> fromEntities(List<HearingAidOutput> hearingAidOutputList) {
        return hearingAidOutputList.stream().map(FindAidOutputTypeRes::fromEntity).toList();
    }
}
