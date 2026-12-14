package com.healingsam.angeljournal.owner.adminsettings.school.dto.res;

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
@Schema(description = "학교 검색 응답")
public class AdminSchoolSearchWrapperRes {

    @Schema(description = "학교 검색 결과 목록")
    private List<AdminSchoolSearchRes> data;

    @Schema(description = "전체 회원 수", example = "125")
    private Integer totalCount;

    @Schema(description = "현재 페이지 번호", example = "1")
    private Integer currentPage;

    @Schema(description = "전체 페이지 수", example = "9")
    private Integer totalPages;

}
