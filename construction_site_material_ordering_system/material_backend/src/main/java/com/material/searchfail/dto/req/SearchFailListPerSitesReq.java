package com.material.searchfail.dto.req;

import com.material.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SearchFailListPerSitesReq extends PaginationReq {
    @Schema(description = "검색할 현장 pk 리스트")
    @NotNull
    private List<Long> siteIds;
}
