package com.healingsam.angeljournal.user.survey.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.domain.Survey;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyAnswerReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyLinkModifyReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveySaveReq;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyRes;
import com.healingsam.angeljournal.user.survey.dto.res.SurveySaveRes;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyStatisticRes;
import com.healingsam.angeljournal.user.survey.service.SurveyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/survey")
@Tag(name = "설문서식 API")
public class SurveyController {

    private final SurveyService surveyService;

    @Operation(summary = "설문 서식 내용 단건 조회")
    @GetMapping("/{oid}")
    @PreAuthorize("@authUtils.isSchoolMember()")
    private ResponseEntity<ApiResponse<SurveyRes>> surveyDetail(@PathVariable("oid") Integer oid) {

        SurveyRes response = surveyService.findSurvey(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "설문 서식 목록 조회", description = "특정 학교의 설문 서식 목록을 조회합니다.")
    @GetMapping("/list")
    @PreAuthorize("@authUtils.isSchoolMember()")
    public ResponseEntity<ApiResponse<List<SurveyRes>>> surveyList(
        @ParameterObject @Valid SurveyReq request) {

        List<SurveyRes> response = surveyService.findSurveyList(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "링크(UUID)로 조회")
    @GetMapping
    public ResponseEntity<ApiResponse<SurveyRes>> surveyDetailByLink(@RequestParam String link) {

        SurveyRes response = surveyService.findByLink(link);

        return DefaultRes.build(response);
    }

    @Operation(summary = "설문 응답")
    @PostMapping("/{oid}/answer")
    public ResponseEntity<ApiResponse<Void>> surveyAnswer(
        @PathVariable Integer oid,
        @RequestBody @Valid SurveyAnswerReq request) {

        request.setSurveyOid(oid);

        surveyService.answerSurvey(request);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "설문 응답 통계 조회")
    @GetMapping("/{oid}/statistic")
    public ResponseEntity<ApiResponse<List<SurveyStatisticRes>>> surveyStatistic(
        @PathVariable Integer oid) {

        List<SurveyStatisticRes> response = surveyService.findStatistic(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "설문 서식 생성/수정")
    @PostMapping
    public ResponseEntity<ApiResponse<SurveySaveRes>> surveyAdd(
        @RequestBody @Valid SurveySaveReq surveySaveReq) {

        SurveySaveRes response = surveyService.addSurvey(surveySaveReq);

        return DefaultRes.build(response);
    }

    @Operation(summary = "링크(UUID) 업데이트")
    @PatchMapping("/{oid}/link")
    public ResponseEntity<ApiResponse<Survey>> surveyLinkModify(@PathVariable Integer oid,
        @RequestBody @Valid SurveyLinkModifyReq request) {

        request.setOid(oid);

        Survey response = surveyService.modifyLink(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "설문 서식 삭제")
    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> surveyAdd(
        @Parameter(description = "삭제할 oid 목록(콤마구분)", example = "1,2,3") @RequestParam String oid,
        @RequestParam Integer schoolOid) {

        surveyService.removeSurvey(oid, schoolOid);

        return DefaultRes.buildDeleteMsg();
    }
}
