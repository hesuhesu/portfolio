package com.hanahearing.orders.dto.res;

import com.hanahearing.domain.HearingAidType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class FindAidTypeRes {
    @Schema(description = "", example = " ")
    private Long hearingAidTypeId;

    @Schema(description = "", example = " ")
    private String typeValue;

    public static FindAidTypeRes fromEntity(HearingAidType hearingAidType) {
        return FindAidTypeRes.builder()
                .hearingAidTypeId(hearingAidType.getHearingAidTypeId())
                .typeValue(hearingAidType.getTypeValue())
                .build();
    }

    public static List<FindAidTypeRes> fromEntities(List<HearingAidType> hearingAidTypes) {
        return hearingAidTypes.stream().map(FindAidTypeRes::fromEntity).toList();
    }
}
