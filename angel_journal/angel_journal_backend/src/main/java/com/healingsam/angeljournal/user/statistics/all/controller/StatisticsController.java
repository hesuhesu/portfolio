package com.healingsam.angeljournal.user.statistics.all.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.statistics.all.dto.req.ManualStatDeleteReq;
import com.healingsam.angeljournal.user.statistics.all.dto.req.ManualStatUpdateReq;
import com.healingsam.angeljournal.user.statistics.all.dto.req.ManualStatUpdateReq.StatUpdateItem;
import com.healingsam.angeljournal.user.statistics.all.dto.req.StatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.all.dto.res.StatisticsSearchWrapperRes;
import com.healingsam.angeljournal.user.statistics.all.service.StatisticsService;
import com.healingsam.angeljournal.user.statistics.grade.dto.req.GradeClassStatisticsSearchReq;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 전체 계통 통계 REST Controller 증상 카테고리별/개별 증상별 통계 조회 기능을 제공합니다.
 */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/statistics/all")
@Tag(name = "전체 계통 통계 API", description = "증상 카테고리별/개별 증상별 통계 조회")
public class StatisticsController {

    private final StatisticsService statisticsService;
    private final AuthUtils authUtils;

    /**
     * 전체 계통 통계 검색 (필터링 가능: 성별 구분, 학생/교직원 포함 여부)
     * <p>
     * 학교/학년도/부서 조건으로 증상 통계를 조회합니다. ADMIN/USER는 자기 학교만, OWNER는 전체 학교 조회 가능합니다.
     *
     * @param request 검색 조건 (년월 YYYYMM 형식, 학교OID, 부서코드, 성별/교직원 필터)
     * @return 월별-카테고리별-증상별 중첩 통계 데이터 (genderIncluded에 따라 M/F/ALL 또는 ALL만)
     */
    @GetMapping("/search")
    @Operation(
        summary = "전체 계통 통계 검색",
        description = """
            학교/학년도/부서 조건으로 증상 통계를 조회합니다.
            
            **SQL 조회**:
            - SQL에서 항상 원천 데이터 조회 (모든 성별, 학생+교직원)
            - stat_save에 자동 저장됨
            
            **응답 필터링**:
            - genderIncluded=true (기본값): M/F/ALL 3가지 성별 행 반환
            - genderIncluded=false: 성별 구분 없이 ALL 행만 반환
            - workerIncluded=true (기본값): 학생+교직원 포함
            - workerIncluded=false: 학생만 포함 (교직원 제외)
            
            **학교/부서 필터링**:
            - schoolOid: null이면 전체 학교, 지정하면 해당 학교만
            - schoolSub: null이면 전체 학교급, 지정하면 해당 학교급만 (K/E/M/H)
            - startYearMonth ~ endYearMonth: 조회 기간
            """,
        parameters = {
            @io.swagger.v3.oas.annotations.Parameter(
                name = "schoolOid",
                description = "대상 학교 OID (null이면 전체 학교)",
                example = "12345"
            ),
            @io.swagger.v3.oas.annotations.Parameter(
                name = "schoolSub",
                description = "학교급 코드 (null이면 전체 학교급, K:유치원, E:초등, M:중등, H:고등)",
                example = "E"
            ),
            @io.swagger.v3.oas.annotations.Parameter(
                name = "genderIncluded",
                description = "성별 구분 표시 여부 (true: M/여/합계, false: 합계만) [기본값: true]",
                example = "true"
            ),
            @io.swagger.v3.oas.annotations.Parameter(
                name = "workerIncluded",
                description = "교직원 포함 여부 (true: 학생+교직원, false: 학생만) [기본값: true]",
                example = "true"
            ),
            @io.swagger.v3.oas.annotations.Parameter(
                name = "startYearMonth",
                description = "시작 년월 (YYYYMM 형식)",
                example = "202403"
            ),
            @io.swagger.v3.oas.annotations.Parameter(
                name = "endYearMonth",
                description = "종료 년월 (YYYYMM 형식)",
                example = "202412"
            )
        }
    )
    @ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "통계 조회 성공",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = StatisticsSearchWrapperRes.class)
            )
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "400",
            description = "잘못된 요청 (파라미터 검증 실패)"
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "401",
            description = "미인증 사용자"
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "403",
            description = "접근 권한 없음"
        )
    })
    public ResponseEntity<DefaultRes.ApiResponse<StatisticsSearchWrapperRes>> search(
        @ParameterObject @Valid StatisticsSearchReq request,
        @AuthenticationPrincipal JwtAuthenticationFilter.AuthenticationObject ao
    ) {
        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());
        StatisticsSearchWrapperRes response = statisticsService.findStatistics(ao, request);
        return DefaultRes.build(response);
    }

    /**
     * 통계 데이터 수기입력 수정
     *
     * <p>
     * 하나 이상의 통계 행을 수기입력으로 수정합니다. 해당 데이터는 stat_save 테이블에 저장됩니다.
     *
     * @param request 수정할 통계 데이터 목록
     * @param ao      인증 객체
     * @return 수정 완료 메시지
     */
    @PutMapping("/manual-input")
    @Operation(
        summary = "통계 데이터 수기입력 수정",
        description = """
            하나 이상의 통계 데이터를 수기입력으로 수정합니다.
            
            **권한 요구**:
            - OWNER: 모든 학교 수정 가능
            - ADMIN/USER: 자신의 학교만 수정 가능
            
            **요청 데이터**:
            - updateList: 수정할 데이터 목록 (1~100개)
            - 각 항목: year, month, gender, sympCatcode, statCnt(새 값)
            
            **응답**:
            - "수정되었습니다." 메시지
            """,
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "수정할 통계 데이터",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ManualStatUpdateReq.class)
            )
        )
    )
    @ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "수정 성공"
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "400",
            description = "잘못된 요청 또는 권한 없는 학교"
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "401",
            description = "미인증 사용자"
        )
    })
    public ResponseEntity<DefaultRes.ApiResponse<Void>> updateManualStatistics(
        @RequestBody @Valid ManualStatUpdateReq request,
        @AuthenticationPrincipal JwtAuthenticationFilter.AuthenticationObject ao
    ) {
        List<Integer> schOidList = request.getUpdateList().stream().map(
                StatUpdateItem::getSchoolOid)
            .distinct()
            .toList();

        for (int schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        statisticsService.updateManualStatistics(ao, request);
        return DefaultRes.buildUpdateMsg();
    }

    /**
     * 통계 데이터 수기입력 삭제
     *
     * <p>
     * 현재 조회 조건에 해당하는 모든 수기입력 데이터를 삭제합니다.
     *
     * @param request 삭제 조건 (현재 조회 필터)
     * @param ao      인증 객체
     * @return 삭제 완료 메시지
     */
    @DeleteMapping("/manual-input")
    @Operation(
        summary = "통계 데이터 수기입력 삭제",
        description = """
            현재 조회 조건에 해당하는 모든 수기입력 데이터를 삭제합니다.
            
            **조건**:
            - schoolOids: 대상 학교 (null이면 사용자 권한의 학교)
            - schoolSubs: 부서 코드 필터
            - year/month 범위: 해당 기간의 데이터
            
            **권한 요구**:
            - OWNER: 모든 학교 삭제 가능
            - ADMIN/USER: 자신의 학교만 삭제 가능
            
            **응답**:
            - "삭제되었습니다." 메시지
            """,
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "삭제 조건 (현재 조회 필터)",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ManualStatDeleteReq.class)
            )
        )
    )
    @ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "삭제 성공"
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "400",
            description = "잘못된 요청"
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "401",
            description = "미인증 사용자"
        )
    })
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteManualStatistics(
        @RequestBody @Valid ManualStatDeleteReq request,
        @AuthenticationPrincipal JwtAuthenticationFilter.AuthenticationObject ao
    ) {
        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());
        statisticsService.deleteManualStatistics(ao, request);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(summary = "전체 계통 집계 엑셀 다운로드")
    @GetMapping("/excel-download")
    public void excel(
        @ParameterObject @Valid StatisticsSearchReq request, HttpServletResponse response)
        throws IOException {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        byte[] file = statisticsService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_전체_계통_집계.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }
}
