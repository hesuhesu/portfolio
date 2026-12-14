package com.healingsam.angeljournal.owner.adminsettings.useraggregate.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.req.AdminUserAggregateSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.AdminUserAggregateSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.service.AdminUserAggregateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 관리자 접속자 집계 Controller
 */
@Tag(name = "관리자 > 접속자 집계", description = "Owner 전용 - 접속자 집계 통계 API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/owner/user-aggregate")
@PreAuthorize("@authUtils.isOwner()")
public class AdminUserAggregateController {

    private final AdminUserAggregateService adminUserAggregateService;

    /**
     * 접속자 집계 검색 API
     * <p>
     * 4개의 테이블 데이터를 통합하여 반환:
     * <ul>
     *     <li>테이블1: 지역별 접속 통계 (일자, 시/도, 구/군, 성별)</li>
     *     <li>테이블2: 접속자 현황 요약 (총 등록인원, 금일, 전일, 현재월, 올해, 계)</li>
     *     <li>테이블3: 실시간 접속자 명단 (실시간 조회 시에만)</li>
     *     <li>테이블4: 일일 접속 집계 (날짜, 접속자수)</li>
     * </ul>
     *
     * @param request 검색 조건 (성별 사용여부, 기준, 기간)
     * @return 접속자 집계 통계 통합 응답
     */
    @GetMapping("/search")
    @Operation(
            summary = "접속자 집계 검색",
            description = "접속자 집계 통계를 조회합니다. " +
                    "성별 구분 사용 여부, 집계 기준(실시간/일별/월별/학년도별), 기간을 선택할 수 있으며, " +
                    "4개의 서로 다른 테이블 데이터(지역별 통계, 접속자 현황, 실시간 명단, 일일 집계)를 통합하여 반환합니다. " +
                    "\n\n**권한**: Owner 전용"
    )
    public ResponseEntity<DefaultRes.ApiResponse<AdminUserAggregateSearchWrapperRes>> search(
            @ParameterObject @Valid AdminUserAggregateSearchReq request) {

        AdminUserAggregateSearchWrapperRes response = adminUserAggregateService.findUserAggregateStats(request);
        return DefaultRes.build(response);
    }
}
