package com.healingsam.angeljournal.user.main.controller;

import com.healingsam.angeljournal.user.bang1004.dto.res.DrugQnaSummaryListRes;
import com.healingsam.angeljournal.user.bang1004.dto.res.PlanFormSummaryListRes;
import com.healingsam.angeljournal.user.bang1004.service.Bang1004Service;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.main.dto.req.MainReq;
import com.healingsam.angeljournal.user.main.dto.req.MainUserReq;
import com.healingsam.angeljournal.user.main.dto.res.MainRes;
import com.healingsam.angeljournal.user.main.dto.res.MainUserRes;
import com.healingsam.angeljournal.user.main.service.MainService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/main")
@Tag(name = "메인페이지 API")
public class MainController {

    private final MainService mainService;
    private final Bang1004Service bang1004Service;

    @Operation(summary = "메인페이지 종합 데이터 조회 (지속 수정 중)", description = "메인페이지에서 필요한 모든 데이터를 종합적으로 조회합니다.  (지속 수정 중)")
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<MainRes>> allMainData(
        @Valid @ParameterObject MainReq request) {

        MainRes response = new MainRes();

        // 의약품 QnA
        List<DrugQnaSummaryListRes> recentDrugQnaList = bang1004Service.findRecentDrugQnaList(4);
        response.setDugQnaList(recentDrugQnaList);

        // 계획서식
        List<PlanFormSummaryListRes> recentPlanFormList = bang1004Service.findRecentPlanFormList(4);
        response.setPlanFormList(recentPlanFormList);

        mainService.mainData(request, response);

        return DefaultRes.build(response);
    }

    @Operation(summary = "메인페이지 유저 검색", description = "메인페이지에서 유저 이름 입력을 통한 자동완성 목록을 요청합니다.")
    @GetMapping("/user")
    public ResponseEntity<ApiResponse<List<MainUserRes>>> mainUserList(
        @Valid @ParameterObject MainUserReq request) {

        List<MainUserRes> response = mainService.selectUserInMain(request);

        return DefaultRes.build(response);
    }
}
