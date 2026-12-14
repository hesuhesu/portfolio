package com.healingsam.angeljournal.user.bang1004.controller;

import com.healingsam.angeljournal.user.bang1004.dto.res.PlanFormSummaryListRes;
import com.healingsam.angeljournal.user.bang1004.dto.res.DrugQnaSummaryListRes;
import com.healingsam.angeljournal.user.bang1004.service.Bang1004Service;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/1004-bang")
@Tag(name = "천사방 API - 테스트용 컨트롤러")
public class Bang1004Controller {

    private final Bang1004Service bang1004Service;

    @Operation(summary = "최근 의약품 QnA 게시글 목록 조회")
    @GetMapping("/board/drug-qna/summary")
    public ResponseEntity<ApiResponse<List<DrugQnaSummaryListRes>>> recentDrugQnaList(
        @Parameter(description = "최대 조회 개수 (기본값: 4)") @RequestParam(required = false, defaultValue = "4") Integer size) {

        List<DrugQnaSummaryListRes> response = bang1004Service.findRecentDrugQnaList(size);

        return DefaultRes.build(response);
    }

    @Operation(summary = "최근 계획서식 게시글 목록 조회")
    @GetMapping("/board/plan-form/summary")
    public ResponseEntity<ApiResponse<List<PlanFormSummaryListRes>>> recentPlanFormList(
        @Parameter(description = "최대 조회 개수 (기본값: 4)") @RequestParam(required = false, defaultValue = "4") Integer size) {

        List<PlanFormSummaryListRes> response = bang1004Service.findRecentPlanFormList(
            size);

        return DefaultRes.build(response);
    }
}
