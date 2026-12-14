package com.healingsam.angeljournal.user.commcode.controller;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.commcode.dto.req.SolutionReq;
import com.healingsam.angeljournal.user.commcode.dto.res.CommcodeRes;
import com.healingsam.angeljournal.user.commcode.dto.res.SolutionRes;
import com.healingsam.angeljournal.user.commcode.enums.CommcodeCategory;
import com.healingsam.angeljournal.user.commcode.service.CommcodeService;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/commcode")
@Tag(name = "공통코드 API")
public class CommcodeController {

    private final CommcodeService commcodeService;
    private final AuthUtils authUtils;

    @Operation(summary = "특정 카테고리 공통코드 목록 조회", description = "특정 카테고리의 공통코드 데이터 목록을 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<CommcodeRes>>> commcodeListByCategory(
        @Parameter(description =
            "공통코드 카테고리 코드 : AS: 병설구분, BROWSER: 브라우저, COUNTRY: 국가, JB: 직업, REGION: 지역, SC: 증상계통, ST: 재고입력구분, TR: 처치코드, WK: 직원구분, WT: 직장구분")
        @RequestParam(required = false) CommcodeCategory category) {

        List<CommcodeRes> response = commcodeService.findAllByCategory(category);

        return DefaultRes.build(response);
    }

    @Operation(summary = "처치 목록 조회", description = "메인페이지 처치 등록 시, 가능한 처치 목록을 조회합니다.")
    @GetMapping("/solution")
    public ResponseEntity<ApiResponse<List<SolutionRes>>> solutionList(
        @ParameterObject @Valid SolutionReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<SolutionRes> response = commcodeService.findSolutionList(request);

        return DefaultRes.build(response);
    }

}
