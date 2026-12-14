package com.hanahearing.survey.service;


import com.hanahearing.alert.mapper.AlertMapper;
import com.hanahearing.domain.Alert;
import com.hanahearing.domain.Survey;
import com.hanahearing.domain.SurveyAnswer;
import com.hanahearing.domain.SurveyOption;
import com.hanahearing.domain.SurveyQuestion;
import com.hanahearing.domain.User;
import com.hanahearing.domain.enums.SurveyQuestionType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.survey.SurveyAnswerRaw;
import com.hanahearing.survey.dto.AnswerDetail;
import com.hanahearing.survey.dto.AnswerGroupedRes;
import com.hanahearing.survey.dto.QuestionAnswerGroup;
import com.hanahearing.survey.dto.SurveyAnswerAggregationRes;
import com.hanahearing.survey.dto.SurveyFranchiseParticipationData;
import com.hanahearing.survey.dto.SurveyInfoRes;
import com.hanahearing.survey.dto.SurveyListReq;
import com.hanahearing.survey.dto.SurveyListRes;
import com.hanahearing.survey.dto.SurveyOptionRespondentData;
import com.hanahearing.survey.dto.SurveyParticipantData;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.survey.mapper.SurveyMapper;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class SurveyService {

	private final SurveyMapper surveyMapper;
	private final AlertMapper alertMapper;

	private static final Map<String, String> SURVEY_LIST_SORT = Map.ofEntries(
			Map.entry("title", ListSortUtils.text("s.title")),
			Map.entry("status", "s.status"),
			Map.entry("createdAt", "s.created_at"),
			Map.entry("startDate", "s.start_date"),
			Map.entry("endDate", "s.end_date"),
			// 설문 참여 여부: answered_yn 은 SELECT 절 alias — PostgreSQL ORDER BY alias 지원
			Map.entry("answeredYn", "answered_yn"));

//	설문 검색
	public SurveyListRes getSurveyList(SurveyListReq req) {
		log.info("설문 검색 시작 - pageNo: {}, limit: {}", req.getPageNo(), req.getLimit());

		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				SURVEY_LIST_SORT,
				"s.created_at DESC, s.survey_id DESC"));

		List<SurveyInfoRes> list = surveyMapper.getSurveyList(req);
		int totalCount = surveyMapper.getSurveyListCount(req);

		// 전체 페이지 수 계산
		int totalPages = (int) Math.ceil((double) totalCount / req.getLimit());

		SurveyListRes result = SurveyListRes.builder()
			.list(list)
			.totalCount(totalCount)
			.totalPages(totalPages)
			.pageNo(req.getPageNo())
			.limit(req.getLimit())
			.build();

		log.info("설문 검색 완료 - 전체: {}, 페이지: {}/{}", totalCount, req.getPageNo(), totalPages);

		return result;
	}


	// 설문 상세
	@Transactional
	public Survey getSurveyDetail(int surveyId, int userId) {
		Survey survey = surveyMapper.selectSurveyWithQuestions(surveyId);
		if (survey == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		// ⭐ 조회 기록 생성 (상세 조회 시점)
		recordSurveyView(surveyId, userId);

		List<SurveyOption> allOptions = surveyMapper.selectOptionsBySurveyId(surveyId);

		Map<Integer, List<SurveyOption>> optionGrouped = allOptions.stream()
				.collect(Collectors.groupingBy(SurveyOption::getSurveyQuestionId));

		for (SurveyQuestion question : survey.getQuestionList()) {
			List<SurveyOption> options = optionGrouped.getOrDefault(question.getSurveyQuestionId(), List.of());
			question.setOptionList(options);
		}

		return survey;
	}

	// 내부용 - 조회 기록 없이 상세 조회
	private Survey getSurveyDetailWithoutViewTracking(int surveyId) {
		Survey survey = surveyMapper.selectSurveyWithQuestions(surveyId);
		if (survey == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		List<SurveyOption> allOptions = surveyMapper.selectOptionsBySurveyId(surveyId);

		Map<Integer, List<SurveyOption>> optionGrouped = allOptions.stream()
				.collect(Collectors.groupingBy(SurveyOption::getSurveyQuestionId));

		for (SurveyQuestion question : survey.getQuestionList()) {
			List<SurveyOption> options = optionGrouped.getOrDefault(question.getSurveyQuestionId(), List.of());
			question.setOptionList(options);
		}

		return survey;
	}


	// 설문 저장
	public Survey insertSurvey(Survey survey) {

		surveyMapper.insertSurvey(survey); // surveyId 생성됨

		for (SurveyQuestion question : survey.getQuestionList()) {
			question.setSurveyId(survey.getSurveyId());
			surveyMapper.insertSurveyQuestion(question); // questionId 생성됨

			if (requiresOptions(question.getQuestionType())) {
				for (SurveyOption option : question.getOptionList()) {
					option.setSurveyQuestionId(question.getSurveyQuestionId());
					surveyMapper.insertSurveyOption(option);
				}
			}
		}

		return getSurveyDetailWithoutViewTracking(survey.getSurveyId());
	}

// 설문 수정
	@Transactional
	public Survey updateSurvey(Survey survey) {
		// 기존 설문 조회 및 상태 확인
		Survey existing = surveyMapper.selectSurveyById(survey.getSurveyId());
		if (existing == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		if (existing.getStatus() != 0) {
			throw new CommonException(ExceptionCode.FAILED_MODIFY_SURVEY);
		}

		// 응답이 있으면 수정 차단
		if (surveyMapper.existsSurveyAnswer(existing.getSurveyId())) {
			throw new CommonException(ExceptionCode.FAILED_MODIFY_SURVEY_HAS_ANSWER);
		}

		// 설문 기본 정보 수정
		surveyMapper.updateSurvey(survey);

		// 기존 질문 목록 조회
		List<SurveyQuestion> existingQuestions = surveyMapper.selectQuestionsBySurveyId(survey.getSurveyId());
		Map<Integer, SurveyQuestion> existingQuestionMap = existingQuestions.stream()
				.collect(Collectors.toMap(SurveyQuestion::getSurveyQuestionId, q -> q));

		Set<Integer> inputQuestionIds = survey.getQuestionList().stream()
				.filter(q -> q.getSurveyQuestionId() != 0)
				.map(SurveyQuestion::getSurveyQuestionId)
				.collect(Collectors.toSet());

		// 삭제된 질문 제거
		for (SurveyQuestion old : existingQuestions) {
			if (!inputQuestionIds.contains(old.getSurveyQuestionId())) {
				surveyMapper.deleteOptionsByQuestionId(old.getSurveyQuestionId());
				surveyMapper.deleteSurveyQuestion(old.getSurveyQuestionId());
			}
		}

		// 질문 수정 또는 추가
		for (SurveyQuestion question : survey.getQuestionList()) {
			question.setSurveyId(survey.getSurveyId());

			if (question.getSurveyQuestionId() == 0) {
				// 신규 질문
				surveyMapper.insertSurveyQuestion(question);
			} else {
				// 기존 질문 수정
				surveyMapper.updateSurveyQuestion(question);
				surveyMapper.deleteOptionsByQuestionId(question.getSurveyQuestionId()); // 기존 옵션은 삭제 후 재삽입
			}

			// 옵션이 필요한 질문인 경우 처리
			if (requiresOptions(question.getQuestionType())) {
				for (SurveyOption option : question.getOptionList()) {
					option.setSurveyQuestionId(question.getSurveyQuestionId());
					surveyMapper.insertSurveyOption(option);
				}
			}
		}

		return getSurveyDetailWithoutViewTracking(survey.getSurveyId());
	}

	//	설문 상태 조절
	@Transactional
	public void updateSurveyStatus(int surveyId, int status) {
		Survey survey = surveyMapper.selectSurveyById(surveyId);
		if (survey == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		// 필요 시 상태 전이 제한 로직 추가 가능
		surveyMapper.updateSurveyStatus(surveyId, status);
	}

	/** 종료일이 지난 설문을 완료(2) 상태로 일괄 변경 */
	@Transactional
	public void completeExpiredSurveys() {
		LocalDate today = LocalDate.now();
		List<Integer> expiredIds = surveyMapper.selectSurveyIdsExpiredAndNotCompleted(today);
		if (expiredIds.isEmpty()) {
			return;
		}
		for (Integer surveyId : expiredIds) {
			surveyMapper.updateSurveyStatus(surveyId, 2); // 2 = 완료
		}
		log.info("설문 만료 처리 완료: {}건 (surveyIds: {})", expiredIds.size(), expiredIds);
	}



	@Transactional
	//	설문 답변 저장
	public void submitAnswers(List<SurveyAnswer> answerList) {
		for (SurveyAnswer answer : answerList) {
			surveyMapper.insertSurveyAnswer(answer);
		}
	}

//	 유저별 설문 답변 조회

	public Map<String, AnswerGroupedRes> getGroupedAnswers(int surveyId, int userId) {
		List<SurveyAnswer> answers = surveyMapper.selectAnswersBySurveyAndUser(surveyId, userId);

		Map<String, AnswerGroupedRes> result = new HashMap<>();

		for (SurveyAnswer answer : answers) {
			String qid = String.valueOf(answer.getSurveyQuestionId());
			result.putIfAbsent(qid, new AnswerGroupedRes());
			AnswerGroupedRes res = result.get(qid);
			res.setSurveyQuestionId(answer.getSurveyQuestionId()); // 원래 숫자값은 여기에 유지

			if (answer.getSurveyOptionId() != null) {
				if (res.getOptionIds() == null) {
					res.setOptionIds(new ArrayList<>());
				}
				res.getOptionIds().add(answer.getSurveyOptionId());
			}

			if (answer.getAnswerText() != null) {
				res.setAnswerText(answer.getAnswerText());
			}
		}

		return result;
	}

//	설문 답변 수정
	@Transactional
	public void updateAnswers(List<SurveyAnswer> answers) {



		if (answers == null || answers.isEmpty()) return;

		int surveyId = answers.get(0).getSurveyId();
		int userId = answers.get(0).getUserId();
		int surveyStatus = surveyMapper.getSurveyStatus(surveyId);

		if(surveyStatus != 1) {

			throw new CommonException(ExceptionCode.INVALID_SURVEY_STATUS);

		}

		surveyMapper.deleteAnswersBySurveyAndUser(surveyId, userId);

		for (SurveyAnswer answer : answers) {
			surveyMapper.insertSurveyAnswer(answer);
		}
	}


//	설문 통계

	public SurveyAnswerAggregationRes getSurveyResult(int surveyId, User user) {
		List<SurveyAnswerRaw> rawList = surveyMapper.getAnswersBySurveyId(surveyId);
		Survey survey = surveyMapper.selectSurveyById(surveyId);

		Map<Integer, QuestionAnswerGroup> groupMap = new LinkedHashMap<>();

		for (SurveyAnswerRaw raw : rawList) {
			groupMap.putIfAbsent(raw.getSurveyQuestionId(), new QuestionAnswerGroup());
			QuestionAnswerGroup q = groupMap.get(raw.getSurveyQuestionId());

			q.setSurveyQuestionId(raw.getSurveyQuestionId());
			q.setQuestionText(raw.getQuestionText());
			q.setQuestionType(raw.getQuestionType());

			if (raw.getUserId() != null) {
				AnswerDetail detail = new AnswerDetail();
				detail.setUserId(raw.getUserId());
				detail.setSurveyOptionId(raw.getSurveyOptionId());
				detail.setAnswerText(raw.getAnswerText());
				detail.setCreatedAt(raw.getCreatedAt());
				detail.setUserName(raw.getUserName());
				detail.setCenterName(raw.getCenterName());

				if (q.getAnswers() == null) q.setAnswers(new ArrayList<>());
				q.getAnswers().add(detail);
			}
		}

		SurveyAnswerAggregationRes result = new SurveyAnswerAggregationRes();
		result.setSurveyId(surveyId);
		result.setTitle(survey.getTitle());
		result.setQuestionList(new ArrayList<>(groupMap.values()));

		// If HQ user (role='1'), add franchise participation data
		if ("1".equals(user.getRole())) {
			enrichFranchiseParticipationData(result, surveyId);
		}

		return result;
	}

	/** 본사 전용: 특정 선택지를 고른 응답자 목록 (센터·사용자) */
	public List<SurveyOptionRespondentData> getSurveyOptionRespondents(
			int surveyId, int surveyQuestionId, int surveyOptionId, User user) {
		if (!"1".equals(user.getRole())) {
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}
		return surveyMapper.findSurveyOptionRespondents(surveyId, surveyQuestionId, surveyOptionId);
	}

	/**
	 * 설문의 가맹점 참여 현황 데이터를 응답에 추가
	 */
	private void enrichFranchiseParticipationData(SurveyAnswerAggregationRes response, int surveyId) {
		// 1. Get participated franchises
		List<SurveyFranchiseParticipationData> participated =
			surveyMapper.findParticipatedFranchiseListBySurveyId(surveyId);

		// 2. Get all participants for grouping
		List<SurveyParticipantData> allParticipants =
			surveyMapper.findAllParticipantsBySurveyId(surveyId);

		// 3. Group participants by franchiseId
		Map<Integer, List<SurveyParticipantData>> participantsByFranchise =
			allParticipants.stream()
				.collect(Collectors.groupingBy(SurveyParticipantData::getFranchiseId));

		// 4. Attach participants to each franchise
		for (SurveyFranchiseParticipationData franchise : participated) {
			franchise.setParticipants(
				participantsByFranchise.getOrDefault(
					franchise.getFranchiseId(),
					Collections.emptyList()
				)
			);
		}

		// 5. Get unparticipated franchises
		List<SurveyFranchiseParticipationData> unparticipated =
			surveyMapper.findUnparticipatedFranchiseListBySurveyId(surveyId);

		// 6. Set response data
		response.setParticipatedFranchises(participated);
		response.setUnparticipatedFranchises(unparticipated);
		response.setTotalFranchiseCount(participated.size() + unparticipated.size());
		response.setParticipatedFranchiseCount(participated.size());
	}




	private boolean requiresOptions(SurveyQuestionType questionType) {
		return questionType == SurveyQuestionType.OBJECTIVE ||
				questionType == SurveyQuestionType.MULTIPLE ||
				questionType == SurveyQuestionType.DROPDOWN;
	}

	/**
	 * 설문 조회 기록 생성 (중복 방지)
	 * 사용자가 설문을 클릭하여 상세 페이지로 이동할 때 호출됨
	 */
	@Transactional
	public void recordSurveyView(int surveyId, int userId) {
		log.info("설문 조회 기록 생성 - surveyId: {}, userId: {}", surveyId, userId);

		// 이미 조회 기록이 있는지 확인 (중복 방지)
		boolean alreadyViewed = alertMapper.existsSurveyView(surveyId, userId);

		if (!alreadyViewed) {
			// Alert 레코드 생성
			Alert alert = Alert.builder()
				.userId(userId)
				.refType("S")  // Survey
				.refId(surveyId)
				.title("설문 조회")
				.isRead(true)
				.isShow(false)
				.createdAt(LocalDateTime.now())
				.updatedAt(LocalDateTime.now())
				.build();

			alertMapper.insertAlert(alert);
			log.info("설문 조회 기록 저장 완료 - alertId: {}", alert.getAlertId());
		} else {
			log.debug("이미 조회 기록 존재 - surveyId: {}, userId: {}", surveyId, userId);
		}
	}





}
