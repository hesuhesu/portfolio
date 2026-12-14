package com.ctl.progress.dto.res;

import com.ctl.common.page.res.PageRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class WorkProgressListRes {

    @Schema(description = "목록 데이터")
    private List<WorkProgressListItemRes> contents;

    @Schema(description = "현재 페이지")
    private int page;

    @Schema(description = "페이지 크기")
    private int size;

    @Schema(description = "오프셋")
    private int offset;

    @Schema(description = "검색 결과 건수 (status 필터 포함)")
    private int totalCount;

    @Schema(description = "전체 페이지 수")
    private int totalPage;

    @Schema(description = "마지막 페이지 여부")
    private boolean last;

    @Schema(description = "통계 카드 (status 드롭다운만 제외, searchField·기간·등급·키워드 동일 적용)")
    private WorkProgressStatisticsRes statistics;

    public static WorkProgressListRes of(
            PageRes<WorkProgressListItemRes> page,
            WorkProgressStatisticsRes statistics
    ) {
        return new WorkProgressListRes(
                page.getContents(),
                page.getPage(),
                page.getSize(),
                page.getOffset(),
                page.getTotalCount(),
                page.getTotalPage(),
                page.isLast(),
                statistics
        );
    }
}
