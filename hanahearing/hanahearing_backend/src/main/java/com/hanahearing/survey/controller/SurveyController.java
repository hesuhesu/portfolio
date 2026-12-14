package com.hanahearing.survey.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.Survey;
import com.hanahearing.domain.SurveyAnswer;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.survey.dto.AnswerGroupedRes;
import com.hanahearing.survey.dto.SurveyAnswerAggregationRes;
import com.hanahearing.survey.dto.SurveyOptionRespondentData;
import com.hanahearing.survey.dto.SurveyListReq;
import com.hanahearing.survey.dto.SurveyListRes;
import com.hanahearing.survey.dto.SurveyStatusUpdateReq;
import com.hanahearing.survey.service.SurveyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/survey")
@Tag(name = "설문조사 관리", description = "설문조사 관리 API")
public class SurveyController {

	private final SurveyService surveyService;


	@GetMapping()
	@Operation(summary = "설문 검색", description = "")
	public ResponseEntity<SurveyListRes> getSurveyList(@ParameterObject SurveyListReq req) {

		return DefaultRes.build(surveyService.getSurveyList(req));
	}


	@GetMapping("/{surveyId}")
	@Operation(summary = "설문 상세 조회", description = "설문, 질문, 선택지 포함")
	public ResponseEntity<Survey> getSurveyDetail(
			@PathVariable int surveyId,
			@AuthenticationPrincipal User user) {
		Survey survey = surveyService.getSurveyDetail(surveyId, user.getUserId());
		return DefaultRes.build(survey);
	}


	@PostMapping
	@Operation(summary = "설문 등록", description = "질문 및 선택지도 함께 전달")
	public ResponseEntity<Survey> createSurvey(@RequestBody Survey req) {
		Survey created = surveyService.insertSurvey(req);
		return DefaultRes.build(created);
	}


	@PutMapping("/{surveyId}")
	@Operation(summary = "설문 수정", description = "기존 설문을 수정 (질문/옵션도 포함)")
	public ResponseEntity<Survey> updateSurvey(
			@PathVariable int surveyId,
			@RequestBody Survey req) {

		req.setSurveyId(surveyId); // ID 바인딩
		Survey updated = surveyService.updateSurvey(req);
		return DefaultRes.build(updated);
	}

	@PutMapping("/{surveyId}/status")
	@Operation(summary = "설문 상태 변경", description = "설문의 상태만 변경")
	public ResponseEntity<?> updateSurveyStatus(
			@PathVariable int surveyId,
			@RequestBody SurveyStatusUpdateReq req) {

		surveyService.updateSurveyStatus(surveyId, req.getStatus());
		return DefaultRes.build(null);
	}
	@GetMapping("/{surveyId}/answer")
	@Operation(summary = "사용자 설문 응답 조회", description = "설문 ID와 사용자 ID를 기준으로 그룹화된 응답을 조회합니다.")
	public ResponseEntity<Map<String, AnswerGroupedRes>> getGroupedAnswers(
			@PathVariable int surveyId,
			@RequestParam int userId) {

		Map<String, AnswerGroupedRes> response = surveyService.getGroupedAnswers(surveyId, userId);
		return DefaultRes.build(response);
	}

	@GetMapping("/{surveyId}/aggregation")
	@Operation(summary = "설문 통계", description = "설문 ID로 해당 설문의 답변 통계 조회")
	public ResponseEntity<SurveyAnswerAggregationRes> getSurveyResult(
			@PathVariable int surveyId,
			@AuthenticationPrincipal User user) {

		SurveyAnswerAggregationRes response = surveyService.getSurveyResult(surveyId, user);
		return DefaultRes.build(response);
	}

	@GetMapping("/{surveyId}/option-respondents")
	@Operation(summary = "선택지별 응답자", description = "본사 전용. 특정 질문·선택지를 고른 사용자를 센터 단위로 조회합니다.")
	public ResponseEntity<List<SurveyOptionRespondentData>> getSurveyOptionRespondents(
			@PathVariable int surveyId,
			@RequestParam int surveyQuestionId,
			@RequestParam int surveyOptionId,
			@AuthenticationPrincipal User user) {

		List<SurveyOptionRespondentData> list = surveyService.getSurveyOptionRespondents(
				surveyId, surveyQuestionId, surveyOptionId, user);
		return DefaultRes.build(list);
	}


	@PutMapping("/{surveyId}/answer")
	@Operation(summary = "사용자 설문 응답 등록/수정", description = "설문 응답을 수정한 후, 수정된 응답 결과를 반환합니다.")
	public ResponseEntity<Map<String, AnswerGroupedRes>> saveAnswers(
			@PathVariable int surveyId,
			@RequestBody List<SurveyAnswer> answerList) {

		if (answerList == null || answerList.isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_FORM);
		}

		int userId = answerList.get(0).getUserId();
		boolean isValid = answerList.stream()
				.allMatch(a -> a.getSurveyId() == surveyId && a.getUserId() == userId);

		if (!isValid) {
			throw new CommonException(ExceptionCode.INVALID_FORM);
		}


		surveyService.updateAnswers(answerList);


		Map<String, AnswerGroupedRes> updatedAnswers = surveyService.getGroupedAnswers(surveyId,
				userId);
		return DefaultRes.build(updatedAnswers);
	}









}
