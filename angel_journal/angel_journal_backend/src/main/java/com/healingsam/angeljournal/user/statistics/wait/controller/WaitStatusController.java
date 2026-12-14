package com.healingsam.angeljournal.user.statistics.wait.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.statistics.wait.dto.req.WaitStatusDeleteReq;
import com.healingsam.angeljournal.user.statistics.wait.dto.req.WaitStatusSearchReq;
import com.healingsam.angeljournal.user.statistics.wait.dto.res.WaitStatusRowRes;
import com.healingsam.angeljournal.user.statistics.wait.service.WaitStatusService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 대기 현황 Controller
 */
@RestController
@RequestMapping("/api/statistics/wait")
@RequiredArgsConstructor
@Tag(name = "대기 현황", description = "보건실 대기 현황 조회 및 관리 API")
public class WaitStatusController {

    private final WaitStatusService waitStatusService;
    private final AuthUtils authUtils;

    /**
     * 대기 현황 조회
     *
     * @param request 조회 요청 정보
     * @return 대기 현황 목록
     */
    @GetMapping("/search")
    @Operation(summary = "대기 현황 조회",
               description = "기간 범위로 대기 현황을 조회합니다.",
               parameters = {
                   @Parameter(name = "schoolOid", description = "대상 학교 OID (필수)"),
                   @Parameter(name = "startDate", description = "시작 날짜 (yyyymmdd)"),
                   @Parameter(name = "endDate", description = "종료 날짜 (yyyymmdd)")
               })
    @ApiResponse(responseCode = "200",
                 description = "조회 성공",
                 content = @Content(schema = @Schema(implementation = WaitStatusRowRes.class)))
    public ResponseEntity<DefaultRes.ApiResponse<List<WaitStatusRowRes>>> search(
        @ParameterObject @Valid WaitStatusSearchReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<WaitStatusRowRes> response = waitStatusService.findWaitStatusList(request);

        return DefaultRes.build(response);
    }

    /**
     * 대기 기록 다중 삭제
     *
     * @param request 삭제 요청 정보
     * @return 삭제 결과 메시지
     */
    @DeleteMapping
    @Operation(summary = "대기 기록 다중 삭제",
               description = "여러 개의 대기 기록을 일괄 삭제합니다.")
    @ApiResponse(responseCode = "200",
                 description = "삭제 성공")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteMultiple(
        @RequestBody @Valid WaitStatusDeleteReq request) {

        int deletedCount = waitStatusService.deleteWaitStatus(request.getWaitOids());

        String message = deletedCount + "개의 대기 기록이 삭제되었습니다.";

        return DefaultRes.build(null, message);
    }
}
