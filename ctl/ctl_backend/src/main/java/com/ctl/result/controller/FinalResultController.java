package com.ctl.result.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
import com.ctl.result.dto.req.FinalResultListReq;
import com.ctl.result.dto.res.FinalResultListItemRes;
import com.ctl.result.service.FinalResultQueryService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/results")
@RequiredArgsConstructor
@Tag(name = "최종 결과지 API")
public class FinalResultController {

    private final FinalResultQueryService finalResultQueryService;

    @Operation(
            summary = "최종 결과지 목록 조회",
            description = """
                    final_result 목록을 페이징 조회합니다. (is_delete=0 만)
                    - progress_status 조인: invoiceNo
                    - startDate, endDate: 생성일(created_at) 범위
                    - searchKeyword: Invoice No. 검색
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"invoiceNo","value":"815"},{"key":"url","value":"pdf"}]
                      허용 key: id, invoiceNo, url, createdAt
                    - sortBy: id, invoiceNo, url, createdAt (기본 createdAt DESC)
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.WORK_PROCESS_STATUS, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<FinalResultListItemRes>>> getFinalResults(
            @ParameterObject @ModelAttribute FinalResultListReq req
    ) {
        return DefaultRes.build(finalResultQueryService.getFinalResults(req));
    }
}
