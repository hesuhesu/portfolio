package com.healingsam.angeljournal.owner.adminsettings.user.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원 검색 응답")
public class AdminUserSearchWrapperRes {

    @Schema(description = "회원 검색 결과 목록")
    private List<AdminUserSearchRes> data;

    @Schema(description = "전체 회원 수", example = "125")
    private Integer totalCount;

    @Schema(description = "필터된 회원 수", example = "125")
    private Integer filteredCount;

    @Schema(description = "현재 페이지 번호", example = "1")
    private Integer currentPage;

    @Schema(description = "전체 페이지 수", example = "9")
    private Integer totalPages;
}
