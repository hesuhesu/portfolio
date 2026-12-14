package com.hanahearing_mobile.ema.service;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.file.CommonFileManager;
import com.hanahearing_mobile.ema.EmaDailySequence;
import com.hanahearing_mobile.ema.config.EmaRecordWindowProperties;
import com.hanahearing_mobile.ema.domain.Ema;
import com.hanahearing_mobile.ema.domain.EmaDailyScheduledSendTime;
import com.hanahearing_mobile.ema.domain.EmaFile;
import com.hanahearing_mobile.ema.domain.EmaItem;
import com.hanahearing_mobile.ema.domain.EmaQuestion;
import com.hanahearing_mobile.ema.domain.EmaQuestionBranch;
import com.hanahearing_mobile.ema.domain.EmaQuestionBranchItem;
import com.hanahearing_mobile.ema.domain.EmaQuestionItem;
import com.hanahearing_mobile.ema.domain.EmaRound;
import com.hanahearing_mobile.ema.dto.EmaFileNamingRow;
import com.hanahearing_mobile.ema.dto.request.SubmitSurveyRequest;
import com.hanahearing_mobile.ema.dto.response.EmaCalendarResponse;
import com.hanahearing_mobile.ema.dto.response.EmaCalendarRow;
import com.hanahearing_mobile.ema.dto.response.EmaCommentSttResponse;
import com.hanahearing_mobile.ema.dto.response.EmaDailyResponse;
import com.hanahearing_mobile.ema.dto.response.EmaRoundDetailResponse;
import com.hanahearing_mobile.ema.dto.response.EmaRoundDetailRow;
import com.hanahearing_mobile.ema.dto.response.EmaSummaryResponse;
import com.hanahearing_mobile.ema.dto.response.EmaSummaryRow;
import com.hanahearing_mobile.ema.dto.response.StartSurveyResponse;
import com.hanahearing_mobile.ema.dto.response.SubmitSurveyResponse;
import com.hanahearing_mobile.ema.dto.response.SurveyQuestionsResponse;
import com.hanahearing_mobile.ema.dto.response.SurveyQuestionsResponse.BranchDto;
import com.hanahearing_mobile.ema.dto.response.SurveyQuestionsResponse.ItemDto;
import com.hanahearing_mobile.ema.dto.response.SurveyQuestionsResponse.QuestionDto;
import com.hanahearing_mobile.ema.enums.EmaCalendarStatus;
import com.hanahearing_mobile.ema.enums.EmaDailyRoundStatus;
import com.hanahearing_mobile.ema.exception.EmaExceptionCode;
import com.hanahearing_mobile.ema.policy.EmaPointPolicy;
import com.hanahearing_mobile.ema.repository.EmaRepository;
import com.hanahearing_mobile.ema.util.EmaFileOrgNameBuilder;
import com.hanahearing_mobile.ema.util.EmaFilePathBuilder;
import com.hanahearing_mobile.point.event.PointEarnCommand;
import com.hanahearing_mobile.point.mapper.PointMapper;
import com.hanahearing_mobile.point.policy.PointMilestonePolicy;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

/**
 * EMA 청취기록 — 트랜잭션 경계·도메인 호출·영속성 위임
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class EmaService {

	private final EmaRepository emaRepository;
	private final ApplicationEventPublisher eventPublisher;
	private final EmaSttRefineService emaSttRefineService;
	private final MoAppCodeAuthMapper moAppCodeAuthMapper;
	private final PointMapper pointMapper;

	// 청취기록 허용 시간 설정
	private final EmaRecordWindowProperties emaRecordWindowProperties;

	// 청취기록 알람 전송시간 randomize
	private static final int RANDOM_WINDOW_MINUTES = 90;

	@Transactional
	public List<EmaDailyScheduledSendTime> generateDailyScheduledSendTimes() {
		LocalDate today = LocalDate.now();

		List<EmaDailyScheduledSendTime> existing = emaRepository.findScheduledSendTimesByDate(today);
		if (!existing.isEmpty()) {
			log.info("EMA 오늘 발송 시간 이미 존재 — {}건 스킵", existing.size());
			return existing;
		}

		List<EmaDailyScheduledSendTime> times = new ArrayList<>();

		for (int seq = 1; seq <= 4; seq++) {
			LocalTime sendTime = baseTime(seq)
					.plusMinutes(ThreadLocalRandom.current().nextLong(RANDOM_WINDOW_MINUTES + 1));

			times.add(EmaDailyScheduledSendTime.builder()
					.dailySequence(seq)
					.sendTime(LocalDateTime.of(today, sendTime))
					.build());
		}

		emaRepository.insertScheduledSendTimes(times);
		return times;
	}

	@Transactional
	public StartSurveyResponse startSurvey(String appCode, Integer requestedDailySequence) {
		if (EmaDailySequence.isPractice(requestedDailySequence)) {
			return startPracticeSurvey(appCode);
		}
		return startRegularSurvey(appCode);
	}

	/**
	 * 0차 연습 — 시간 제한 없이 round 생성·재시작
	 */
	private StartSurveyResponse startPracticeSurvey(String appCode) {
		LocalDate today = LocalDate.now();
		LocalDateTime now = LocalDateTime.now();
		Ema ema = ensureEmaForToday(appCode, today);
		preparePracticeRound(ema, now);

		return StartSurveyResponse.builder()
				.dailySequence(EmaDailySequence.PRACTICE)
				.build();
	}

	/**
	 * 1~4차 불시 검사 — 수신 시간·기록 가능 구간 검증
	 */
	private StartSurveyResponse startRegularSurvey(String appCode) {
		LocalDate today = LocalDate.now();
		LocalDateTime now = LocalDateTime.now();

		// 1. 오늘의 scheduled_send_times 조회 (daily_sequence ASC)
		List<EmaDailyScheduledSendTime> todayTimes = emaRepository.getTodayScheduledSendTimes();

		// 2. send_time <= now인 것 중 가장 최근 것을 찾음
		EmaDailyScheduledSendTime matched = null;
		for (int i = todayTimes.size() - 1; i >= 0; i--) {
			if (!todayTimes.get(i).getSendTime().isAfter(now)) {
				matched = todayTimes.get(i);
				break;
			}
		}

		// 매칭되는 send_time이 없으면 불가
		if (matched == null) {
			throw new CommonException(EmaExceptionCode.UNAVAILABLE_TIME);
		}

		// 3. send_time으로부터 1시간 이내인지 확인
		assertWithinRecordWindow(matched.getSendTime(), now);

		// 4. mo_ema가 오늘 없으면 생성
		Ema ema = ensureEmaForToday(appCode, today);

		// 5. 같은 daily_sequence의 round 판별
		EmaRound existingRound = emaRepository.findRoundByEmaIdAndSequence(ema.getEmaId(),
				matched.getDailySequence());
		if (existingRound != null) {
			if (existingRound.getEndAt() != null) {
				// 완료된 round → 예외
				throw new CommonException(EmaExceptionCode.ROUND_ALREADY_EXISTS);
			}
			// 미완료(중단된) round → start_at만 갱신
			emaRepository.updateRoundStartAt(existingRound.getEmaRoundId(), now);
		} else {
			// 6. round 생성
			emaRepository.insertRound(EmaRound.builder()
					.emaId(ema.getEmaId())
					.dailySequence(matched.getDailySequence())
					.startAt(now)
					.build());
		}

		return StartSurveyResponse.builder()
				.dailySequence(matched.getDailySequence())
				.build();
	}

	private Ema ensureEmaForToday(String appCode, LocalDate today) {
		Ema ema = emaRepository.findEmaByAppCodeAndDate(appCode, today);
		if (ema != null) {
			return ema;
		}
		Long appCodeId = emaRepository.findAppCodeIdByCode(appCode);
		ema = Ema.builder()
				.appCodeId(appCodeId)
				.emaDate(today)
				.build();
		emaRepository.insertEma(ema);
		return ema;
	}

	/**
	 * 연습 round — 진행 중이면 start_at만 갱신, 없으면 신규 INSERT(히스토리 누적)
	 */
	private EmaRound preparePracticeRound(Ema ema, LocalDateTime now) {
		EmaRound active = emaRepository.findActiveRoundByEmaIdAndSequence(
				ema.getEmaId(), EmaDailySequence.PRACTICE);
		if (active != null) {
			emaRepository.updateRoundStartAt(active.getEmaRoundId(), now);
			active.setStartAt(now);
			return active;
		}
		EmaRound created = EmaRound.builder()
				.emaId(ema.getEmaId())
				.dailySequence(EmaDailySequence.PRACTICE)
				.startAt(now)
				.build();
		emaRepository.insertRound(created);
		return created;
	}

	private LocalTime baseTime(int dailySequence) {
		return switch (dailySequence) {
			case 1 -> LocalTime.of(9, 0);
			case 2 -> LocalTime.of(12, 0);
			case 3 -> LocalTime.of(16, 0);
			case 4 -> LocalTime.of(20, 0);
			default -> throw new IllegalArgumentException("지원하지 않는 daily_sequence: " + dailySequence);
		};
	}

	/**
	 * 해당 일자·차수의 예정 수신 시각 — 동일 차수 중복 행이 있으면 가장 이른 시각
	 */
	private LocalDateTime findScheduledSendTime(LocalDate emaDate, Integer dailySequence) {
		return emaRepository.findScheduledSendTimesByDate(emaDate).stream()
				.filter(st -> st.getDailySequence().equals(dailySequence))
				.map(EmaDailyScheduledSendTime::getSendTime)
				.min(LocalDateTime::compareTo)
				.orElse(null);
	}

	/**
	 * daily_sequence별 send_time — 스케줄러 중복 실행 시 가장 이른 시각 사용
	 */
	private Map<Integer, LocalDateTime> toSendTimeMapBySequence(
			List<EmaDailyScheduledSendTime> sendTimes) {
		Map<Integer, LocalDateTime> map = new HashMap<>();
		for (EmaDailyScheduledSendTime scheduled : sendTimes) {
			map.merge(scheduled.getDailySequence(), scheduled.getSendTime(),
					(left, right) -> left.isBefore(right) ? left : right);
		}
		return map;
	}

	/**
	 * daily_sequence별 round — 완료 우선, 동일 상태면 startAt이 더 늦은 것
	 */
	private Map<Integer, EmaRound> toRoundMapBySequence(List<EmaRound> rounds) {
		Map<Integer, EmaRound> map = new HashMap<>();
		for (EmaRound round : rounds) {
			map.merge(round.getDailySequence(), round, this::preferRepresentativeRound);
		}
		return map;
	}

	private EmaRound preferRepresentativeRound(EmaRound existing, EmaRound incoming) {
		if (existing.getEndAt() != null && incoming.getEndAt() == null) {
			return existing;
		}
		if (incoming.getEndAt() != null && existing.getEndAt() == null) {
			return incoming;
		}
		if (existing.getStartAt() != null && incoming.getStartAt() != null
				&& incoming.getStartAt().isAfter(existing.getStartAt())) {
			return incoming;
		}
		return existing;
	}

	/**
	 * 수신 시각 도래 후 RECORD_AVAILABLE_DURATION_MINUTES 이내인지 검증
	 */
	private void assertWithinRecordWindow(LocalDateTime sendTime, LocalDateTime now) {
		if (sendTime == null || sendTime.isAfter(now)) {
			throw new CommonException(EmaExceptionCode.UNAVAILABLE_TIME);
		}
		if (!emaRecordWindowProperties.isEnforced()) {
			return;
		}
		long minutesDiff = Duration.between(sendTime, now).toMinutes();
		if (minutesDiff > emaRecordWindowProperties.getDurationMinutes()) {
			throw new CommonException(EmaExceptionCode.UNAVAILABLE_TIME);
		}
	}

	// [보류] 질문 마스터 데이터(mo_ema_question/item/branch) INSERT 미시드 — 슬라이드 #41 기반 데이터 확정 후 구현 예정
	@Transactional(readOnly = true)
	public SurveyQuestionsResponse getSurveyQuestions() {
		// 1. DB에서 4종 데이터 한 번에 조회
		List<EmaQuestion> questions = emaRepository.findAllQuestions();
		List<EmaQuestionItem> items = emaRepository.findAllQuestionItems();
		List<EmaQuestionBranch> branches = emaRepository.findAllBranches();
		List<EmaQuestionBranchItem> branchItems = emaRepository.findAllBranchItems();

		// 2. 인덱스 맵 구성
		Map<Long, List<EmaQuestionItem>> itemsByQuestion = items.stream()
				.collect(Collectors.groupingBy(EmaQuestionItem::getEmaQuestionId));

		Map<Long, List<EmaQuestionBranch>> branchesByQuestion = branches.stream()
				.collect(Collectors.groupingBy(EmaQuestionBranch::getEmaQuestionId));

		Map<Long, List<Long>> branchItemIds = branchItems.stream()
				.collect(Collectors.groupingBy(
						EmaQuestionBranchItem::getEmaQuestionBranchId,
						Collectors.mapping(EmaQuestionBranchItem::getEmaQuestionItemId, Collectors.toList())));

		// 3. QuestionDto 조립
		List<QuestionDto> questionDtos = questions.stream().map(q -> {
			List<ItemDto> itemDtos = itemsByQuestion.getOrDefault(q.getEmaQuestionId(), List.of())
					.stream()
					.map(i -> ItemDto.builder()
							.itemId(i.getEmaQuestionItemId())
							.text(i.getText())
							.build())
					.toList();

			List<BranchDto> branchDtos = branchesByQuestion.getOrDefault(q.getEmaQuestionId(), List.of())
					.stream()
					.map(b -> BranchDto.builder()
							.nextQuestionId(b.getNextEmaQuestionId())
							.isDefault(b.getIsDefault())
							.conditionType(b.getConditionType())
							.priority(b.getPriority())
							.itemIds(branchItemIds.getOrDefault(b.getEmaQuestionBranchId(), List.of()))
							.build())
					.toList();

			return QuestionDto.builder()
					.questionId(q.getEmaQuestionId())
					.code(q.getCode())
					.text(q.getText())
					.isStart(q.getIsStart())
					.isMultiResponse(Boolean.TRUE.equals(q.getIsMultiResponse()))
					.items(itemDtos)
					.branches(branchDtos)
					.build();
		}).toList();

		List<QuestionDto> activeQuestions = questionDtos.stream()
				.filter(q -> !"F1".equals(q.getCode()))
				.toList();

		return SurveyQuestionsResponse.builder()
				.questions(activeQuestions)
				.build();
	}

	/**
	 * 자유기술 음성 STT — 외부 STT 연동 전까지 503 반환
	 */
	public EmaCommentSttResponse transcribeComment(MultipartFile audio) {
		if (audio == null || audio.isEmpty()) {
			throw new CommonException(EmaExceptionCode.FILE_SAVE_FAILED);
		}
		throw new CommonException(EmaExceptionCode.STT_UNAVAILABLE);
	}

	/**
	 * 실시간 STT 초안 → Haiku 텍스트 보정
	 */
	public EmaCommentSttResponse refineCommentTranscript(String transcript) {
		String refined = emaSttRefineService.refineTranscript(transcript);
		return EmaCommentSttResponse.builder().text(refined).build();
	}

	@Transactional
	public SubmitSurveyResponse submitSurvey(String appCode, SubmitSurveyRequest req,
			MultipartFile emaRecord, MultipartFile emaCommentRecord) {
		if (EmaDailySequence.isPractice(req.getDailySequence())) {
			return submitPracticeSurvey(appCode, req, emaRecord, emaCommentRecord);
		}
		return submitRegularSurvey(appCode, req, emaRecord, emaCommentRecord);
	}

	/**
	 * 완료된 회차에 객관식(설문 구간) 음성만 추가 첨부 — 앱이 응답 저장 후 직접 업로드
	 */
	@Transactional
	public void saveRoundRecord(String appCode, Integer dailySequence, MultipartFile emaRecord) {
		if (emaRecord == null || emaRecord.isEmpty()) {
			throw new CommonException(EmaExceptionCode.FILE_SAVE_FAILED);
		}

		LocalDate today = LocalDate.now();
		Ema ema = emaRepository.findEmaByAppCodeAndDate(appCode, today);
		if (ema == null) {
			throw new CommonException(EmaExceptionCode.EMA_NOT_FOUND);
		}

		EmaRound round = emaRepository.findRoundByEmaIdAndSequence(ema.getEmaId(), dailySequence);
		if (round == null) {
			throw new CommonException(EmaExceptionCode.ROUND_NOT_FOUND);
		}

		boolean practice = EmaDailySequence.isPractice(dailySequence);
		saveEmaFile(
				round.getEmaRoundId(),
				round.getDailySequence(),
				emaRecord,
				"EMA_RECORD",
				appCode,
				practice,
				LocalDateTime.now());
	}

	/**
	 * 0차 연습 제출 — ema·round 자동 생성, 캘린더·포인트 미반영
	 */
	private SubmitSurveyResponse submitPracticeSurvey(
			String appCode,
			SubmitSurveyRequest req,
			MultipartFile emaRecord,
			MultipartFile emaCommentRecord) {
		LocalDate today = LocalDate.now();
		LocalDateTime now = LocalDateTime.now();

		Ema ema = ensureEmaForToday(appCode, today);
		EmaRound round = preparePracticeRound(ema, now);

		validateBranchPath(req.getAnswers());
		saveSurveyAnswers(round.getEmaRoundId(), req.getAnswers());
		emaRepository.updateRoundEndAt(round.getEmaRoundId(), now);

		if (req.getComment() != null && !req.getComment().isBlank()) {
			emaRepository.insertEmaComment(round.getEmaRoundId(), req.getComment());
		}

		saveEmaFile(
				round.getEmaRoundId(),
				round.getDailySequence(),
				emaRecord,
				"EMA_RECORD",
				appCode,
				true,
				now);
		saveEmaFile(
				round.getEmaRoundId(),
				round.getDailySequence(),
				emaCommentRecord,
				"EMA_COMMENT_RECORD",
				appCode,
				true,
				now);

		return SubmitSurveyResponse.builder()
				.emaId(ema.getEmaId())
				.build();
	}

	/**
	 * 1~4차 실제 기록 제출
	 */
	private SubmitSurveyResponse submitRegularSurvey(
			String appCode,
			SubmitSurveyRequest req,
			MultipartFile emaRecord,
			MultipartFile emaCommentRecord) {
		LocalDate today = LocalDate.now();
		LocalDateTime now = LocalDateTime.now();

		// 1. ema 조회
		Ema ema = emaRepository.findEmaByAppCodeAndDate(appCode, today);
		if (ema == null) {
			throw new CommonException(EmaExceptionCode.EMA_NOT_FOUND);
		}

		// 2. round 조회 및 검증
		EmaRound round = emaRepository.findRoundByEmaIdAndSequence(ema.getEmaId(),
				req.getDailySequence());
		if (round == null) {
			throw new CommonException(EmaExceptionCode.ROUND_NOT_FOUND);
		}
		if (round.getEndAt() != null) {
			throw new CommonException(EmaExceptionCode.ALREADY_COMPLETED);
		}

		// 3. 수신 시각 기준 1시간 이내인지 확인
		assertWithinRecordWindow(findScheduledSendTime(today, req.getDailySequence()), now);

		// 4. 분기 경로 검증 (불일치 시 WARN 로깅, 저장은 진행)
		validateBranchPath(req.getAnswers());

		// 5. emaItems 배치 저장
		saveSurveyAnswers(round.getEmaRoundId(), req.getAnswers());

		// 6. round 완료 처리
		emaRepository.updateRoundEndAt(round.getEmaRoundId(), now);

		// 7. 코멘트 저장 (있는 경우만) — 차수(round)당 1행
		if (req.getComment() != null && !req.getComment().isBlank()) {
			emaRepository.upsertEmaComment(round.getEmaRoundId(), req.getComment());
		}

		// 8. 음성 녹음 파일 저장
		saveEmaFile(
				round.getEmaRoundId(),
				round.getDailySequence(),
				emaRecord,
				"EMA_RECORD",
				appCode,
				false,
				now);
		saveEmaFile(
				round.getEmaRoundId(),
				round.getDailySequence(),
				emaCommentRecord,
				"EMA_COMMENT_RECORD",
				appCode,
				false,
				now);

		long earnedPoints = publishRegularRoundPointEarn(
				ema.getAppCodeId(),
				ema.getEmaDate(),
				round,
				req.getComment(),
				emaCommentRecord);

		long milestoneBonusPoints = publishMilestoneBonusIfReached(ema.getAppCodeId());

		return SubmitSurveyResponse.builder()
				.emaId(ema.getEmaId())
				.earnedPoints(earnedPoints)
				.milestoneBonusPoints(milestoneBonusPoints)
				.build();
	}

	private void saveSurveyAnswers(Long emaRoundId, List<SubmitSurveyRequest.AnswerDto> answers) {
		List<EmaItem> items = answers.stream()
				.flatMap(a -> a.getSelectedItemIds().stream()
						.map(itemId -> EmaItem.builder()
								.emaRoundId(emaRoundId)
								.emaQuestionItemId(itemId)
								.build()))
				.toList();
		emaRepository.insertEmaItems(items);
	}

	/**
	 * 실전 차수 완료 시 문항·자율기술 포인트 적립 이벤트 발행 — 적립 금액 반환
	 */
	private long publishRegularRoundPointEarn(
			Long appCodeId,
			LocalDate emaDate,
			EmaRound round,
			String comment,
			MultipartFile emaCommentRecord) {
		if (isEmaPointBlockedForDevice(appCodeId, emaDate, round.getDailySequence())) {
			return 0;
		}

		String roundDetail = "emaRoundId=" + round.getEmaRoundId()
				+ ",dailySequence=" + round.getDailySequence();

		long completePoints = pointMapper.selectPointConfigValue("EMA_COMPLETE");
		eventPublisher.publishEvent(new PointEarnCommand(
				appCodeId,
				completePoints,
				EmaPointPolicy.DETAIL_SURVEY_COMPLETE,
				roundDetail));

		boolean hasFreeComment = (comment != null && !comment.isBlank())
				|| (emaCommentRecord != null && !emaCommentRecord.isEmpty());
		if (!hasFreeComment) {
			return completePoints;
		}

		long commentPoints = pointMapper.selectPointConfigValue("EMA_COMMENT");
		eventPublisher.publishEvent(new PointEarnCommand(
				appCodeId,
				commentPoints,
				EmaPointPolicy.DETAIL_FREE_COMMENT,
				roundDetail));

		return completePoints + commentPoints;
	}

	/**
	 * 누적 실전 회차가 마일스톤(100·200회)에 도달하면 보너스 적립 — 기록 완료 기준, 차수 적립 차단과 무관
	 * @return 적립된 보너스 총액 (미달성 시 0)
	 */
	private long publishMilestoneBonusIfReached(Long appCodeId) {
		int totalCompletedRounds = emaRepository.countCompletedRoundsByAppCodeId(appCodeId);
		long bonus = tryPublishMilestoneBonus(
				appCodeId,
				totalCompletedRounds,
				PointMilestonePolicy.MILESTONE_ROUND_100,
				pointMapper.selectPointConfigValue("MILESTONE_BONUS_100"));
		bonus += tryPublishMilestoneBonus(
				appCodeId,
				totalCompletedRounds,
				PointMilestonePolicy.MILESTONE_ROUND_200,
				pointMapper.selectPointConfigValue("MILESTONE_BONUS_200"));
		return bonus;
	}

	/**
	 * @return 실제 적립한 보너스 금액 (미달성 또는 중복이면 0)
	 */
	private long tryPublishMilestoneBonus(
			Long appCodeId, int totalCompletedRounds, int targetRounds, long bonusPoints) {
		if (totalCompletedRounds != targetRounds) {
			return 0;
		}
		if (pointMapper.existsMilestoneEarnByAppCodeId(appCodeId, targetRounds)) {
			return 0;
		}

		String milestonePolicyBonus = Objects.equals(targetRounds, 100)
				? PointMilestonePolicy.DETAIL_MILESTONE_BONUS_100
				: PointMilestonePolicy.DETAIL_MILESTONE_BONUS_200;

		eventPublisher.publishEvent(new PointEarnCommand(
				appCodeId,
				bonusPoints,
				milestonePolicyBonus,
				PointMilestonePolicy.milestoneDetail(targetRounds)));

		return bonusPoints;
	}

	/**
	 * 동일 기기(fcm_token) · 당일 · 회차 — 다른 앱코드가 이미 EMA 적립했으면 차단. 하루 4회(1~4차) 각각 1회만, OTP 다계정 중복 적립 방지.
	 */
	private boolean isEmaPointBlockedForDevice(
			Long appCodeId, LocalDate emaDate, int dailySequence) {
		String fcmToken = moAppCodeAuthMapper.selectFcmTokenByAppCodeId(appCodeId);
		if (fcmToken == null || fcmToken.isBlank()) {
			log.warn(
					"EMA point device check skipped — missing fcm_token, appCodeId={}",
					appCodeId);
			return false;
		}

		boolean blocked = pointMapper.existsEmaEarnByOtherAppCodeOnDeviceForRound(
				fcmToken, appCodeId, emaDate, dailySequence);
		if (blocked) {
			log.info(
					"EMA point earn skipped — other app_code already earned on device for round, appCodeId={}, emaDate={}, dailySequence={}",
					appCodeId,
					emaDate,
					dailySequence);
		}
		return blocked;
	}

	private void saveEmaFile(
			Long emaRoundId,
			Integer dailySequence,
			MultipartFile file,
			String fileType,
			String appCode,
			boolean practice,
			LocalDateTime savedAt) {
		if (file == null || file.isEmpty()) {
			return;
		}

		EmaFileNamingRow naming = emaRepository.findFileNamingContextByAppCode(appCode);
		String extension = resolveFileExtension(file);
		String fileOrgName = EmaFileOrgNameBuilder.build(
				practice,
				savedAt,
				naming != null ? naming.getCenterName() : null,
				naming != null ? naming.getCustomerName() : null,
				extension,
				fileType);
		String fileUrl = EmaFilePathBuilder.buildDirectoryUrl(
				savedAt.toLocalDate(),
				naming != null ? naming.getCenterName() : null,
				dailySequence != null ? dailySequence : 0);
		String fileKey = EmaFilePathBuilder.toFileKey(fileOrgName);
		CommonFileManager.saveFile(fileKey, file, fileUrl);

		emaRepository.insertEmaFile(EmaFile.builder()
				.emaRoundId(emaRoundId)
				.fileKey(fileKey)
				.fileUrl(fileUrl)
				.fileOrgName(fileOrgName)
				.fileType(fileType)
				.build());
	}

	private String resolveFileExtension(MultipartFile file) {
		String original = file.getOriginalFilename();
		if (original != null) {
			int dotIndex = original.lastIndexOf('.');
			if (dotIndex >= 0 && dotIndex < original.length() - 1) {
				return original.substring(dotIndex);
			}
		}

		String contentType = file.getContentType();
		if (contentType != null) {
			if (contentType.contains("wav")) {
				return ".wav";
			}
			if (contentType.contains("webm")) {
				return ".webm";
			}
			if (contentType.contains("mpeg") || contentType.contains("mp3")) {
				return ".mp3";
			}
		}

		return ".wav";
	}

	private void validateBranchPath(List<SubmitSurveyRequest.AnswerDto> answers) {
		List<EmaQuestion> questions = emaRepository.findAllQuestions();
		List<EmaQuestionBranch> branches = emaRepository.findAllBranches();
		List<EmaQuestionBranchItem> branchItems = emaRepository.findAllBranchItems();

		Map<Long, List<EmaQuestionBranch>> branchesByQuestion = branches.stream()
				.collect(Collectors.groupingBy(EmaQuestionBranch::getEmaQuestionId));

		Map<Long, List<Long>> branchItemIds = branchItems.stream()
				.collect(Collectors.groupingBy(
						EmaQuestionBranchItem::getEmaQuestionBranchId,
						Collectors.mapping(EmaQuestionBranchItem::getEmaQuestionItemId, Collectors.toList())));

		// 시작 질문 찾기
		Long currentQuestionId = questions.stream()
				.filter(EmaQuestion::getIsStart)
				.map(EmaQuestion::getEmaQuestionId)
				.findFirst()
				.orElse(null);

		if (currentQuestionId == null) {
			log.warn("[EMA] 분기 검증: 시작 질문(is_start=true)을 찾을 수 없음");
			return;
		}

		for (int i = 0; i < answers.size(); i++) {
			SubmitSurveyRequest.AnswerDto answer = answers.get(i);
			Set<Long> selectedItemIds = new HashSet<>(answer.getSelectedItemIds());

			// 순서 불일치
			if (!answer.getQuestionId().equals(currentQuestionId)) {
				log.warn("[EMA] 분기 경로 불일치: 순서 {}에서 questionId={} (기대={})", i, answer.getQuestionId(),
						currentQuestionId);
			}

			// 분기 규칙으로 다음 질문 결정
			Long nextQuestionId = resolveNextQuestion(
					currentQuestionId, selectedItemIds, branchesByQuestion, branchItemIds);
			currentQuestionId = nextQuestionId;
		}
	}

	private Long resolveNextQuestion(
			Long questionId,
			Set<Long> selectedItemIds,
			Map<Long, List<EmaQuestionBranch>> branchesByQuestion,
			Map<Long, List<Long>> branchItemIds) {

		List<EmaQuestionBranch> questionBranches = branchesByQuestion.get(questionId);
		if (questionBranches == null || questionBranches.isEmpty()) {
			return null;
		}

		// non-default branches를 priority 오름차순으로 순회
		for (EmaQuestionBranch branch : questionBranches) {
			if (branch.getIsDefault()) {
				continue;
			}

			List<Long> condItemIds = branchItemIds.getOrDefault(branch.getEmaQuestionBranchId(),
					List.of());
			if (matchesCondition(selectedItemIds, condItemIds, branch.getConditionType())) {
				return branch.getNextEmaQuestionId();
			}
		}

		// 매칭 안 되면 default branch
		return questionBranches.stream()
				.filter(EmaQuestionBranch::getIsDefault)
				.findFirst()
				.map(EmaQuestionBranch::getNextEmaQuestionId)
				.orElse(null);
	}

	private boolean matchesCondition(Set<Long> selectedItemIds, List<Long> condItemIds,
			String conditionType) {
		if ("ANY".equals(conditionType)) {
			return condItemIds.stream().anyMatch(selectedItemIds::contains);
		}
		if ("ALL".equals(conditionType)) {
			return selectedItemIds.containsAll(condItemIds);
		}
		return false;
	}

	@Transactional(readOnly = true)
	public EmaSummaryResponse getSummary(String appCode, LocalDate emaDate, Integer dailySequence) {
		List<EmaSummaryRow> rows = emaRepository.findSummaryItems(appCode, emaDate, dailySequence);
		if (rows.isEmpty()) {
			throw new CommonException(EmaExceptionCode.EMA_NOT_FOUND);
		}

		EmaSummaryRow first = rows.get(0);

		Map<Long, List<EmaSummaryRow>> groupedByQuestion = rows.stream()
				.collect(Collectors.groupingBy(EmaSummaryRow::questionId));

		List<EmaSummaryResponse.AnswerSummaryDto> answerDtos = groupedByQuestion.entrySet().stream()
				.map(entry -> {
					EmaSummaryRow representative = entry.getValue().get(0);
					List<EmaSummaryResponse.ItemSummaryDto> itemDtos = entry.getValue().stream()
							.map(r -> EmaSummaryResponse.ItemSummaryDto.builder()
									.itemId(r.itemId())
									.text(r.itemText())
									.build())
							.toList();

					return EmaSummaryResponse.AnswerSummaryDto.builder()
							.questionId(representative.questionId())
							.questionCode(representative.questionCode())
							.questionText(representative.questionText())
							.selectedItems(itemDtos)
							.build();
				})
				.toList();

		EmaRound round = emaRepository.findRoundByEmaIdAndSequence(
				first.emaId(), dailySequence);
		String comment = round != null
				? emaRepository.findCommentByRoundId(round.getEmaRoundId())
				: null;
		String commentRecordUrl = round != null
				? emaRepository.findCommentRecordUrlByRoundId(round.getEmaRoundId())
				: null;

		return EmaSummaryResponse.builder()
				.emaId(first.emaId())
				.dailySequence(first.dailySequence())
				.emaDate(first.emaDate())
				.answers(answerDtos)
				.comment(comment)
				.commentRecordUrl(commentRecordUrl)
				.build();
	}

	@Transactional(readOnly = true)
	public EmaCalendarResponse getCalendarMonthly(String appCode, YearMonth yearMonth) {
		LocalDate startDate = yearMonth.atDay(1);
		LocalDate endDate = yearMonth.atEndOfMonth();

		// 1. DB에서 해당 월의 EMA 기록 요약 조회
		List<EmaCalendarRow> rows = emaRepository.findCalendarSummary(appCode, startDate, endDate);

		// 2. ema_date를 키로 하는 Map 구성
		Map<LocalDate, EmaCalendarRow> rowMap = rows.stream()
				.collect(Collectors.toMap(EmaCalendarRow::emaDate, r -> r));

		// 3. 월의 모든 일자를 순회하며 DTO 조립
		List<EmaCalendarResponse.EmaDayStatusDto> dayStatuses = new ArrayList<>();
		for (int day = 1; day <= yearMonth.lengthOfMonth(); day++) {
			LocalDate date = yearMonth.atDay(day);
			EmaCalendarRow row = rowMap.get(date);
			EmaCalendarStatus status = resolveStatus(row);
			dayStatuses.add(EmaCalendarResponse.EmaDayStatusDto.builder()
					.date(date)
					.status(status.getCode())
					.statusName(status.getName())
					.completedRounds(row != null ? row.completedRounds() : 0)
					.build());
		}

		return EmaCalendarResponse.builder()
				.yearMonth(yearMonth.toString())
				.days(dayStatuses)
				.build();
	}

	private EmaCalendarStatus resolveStatus(EmaCalendarRow row) {
		if (row == null || row.completedRounds() == 0) {
			return EmaCalendarStatus.U;
		}
		if (row.completedRounds() >= 4) {
			return EmaCalendarStatus.C;
		}
		return EmaCalendarStatus.P;
	}

	@Transactional(readOnly = true)
	public EmaDailyResponse getCalendarDaily(String appCode, LocalDate emaDate) {
		// 1. 해당 일자의 전역 수신 시간 조회
		List<EmaDailyScheduledSendTime> sendTimes = emaRepository.findScheduledSendTimesByDate(emaDate);
		Map<Integer, LocalDateTime> sendTimeMap = toSendTimeMapBySequence(sendTimes);

		// 2. 사용자의 해당 일자 round 조회 (1~4차만 — 0차 연습은 캘린더 미표시)
		List<EmaRound> rounds = emaRepository.findRoundsByAppCodeAndDate(appCode, emaDate);
		Map<Integer, EmaRound> roundMap = toRoundMapBySequence(rounds);

		// 3. 차수 1~4 순회하며 DTO 조립
		List<EmaDailyResponse.RoundStatusDto> roundStatuses = new ArrayList<>();
		for (int seq = 1; seq <= 4; seq++) {
			LocalDateTime sendTime = sendTimeMap.get(seq);
			EmaRound round = roundMap.get(seq);
			EmaDailyRoundStatus status = resolveDailyStatus(round);

			roundStatuses.add(EmaDailyResponse.RoundStatusDto.builder()
					.dailySequence(seq)
					.sendTime(resolveVisibleSendTime(sendTime, emaDate))
					.startAt(round != null ? round.getStartAt() : null)
					.endAt(round != null ? round.getEndAt() : null)
					.status(status.getCode())
					.statusName(status.getName())
					.build());
		}

		return EmaDailyResponse.builder()
				.emaDate(emaDate)
				.rounds(roundStatuses)
				.build();
	}

	private EmaDailyRoundStatus resolveDailyStatus(EmaRound round) {
		if (round == null) {
			return EmaDailyRoundStatus.U;
		}
		if (round.getEndAt() != null) {
			return EmaDailyRoundStatus.C;
		}
		return EmaDailyRoundStatus.A;
	}

	/**
	 * 사용자 노출용 수신 시각 — 아직 도래하지 않은 시각은 null
	 */
	private LocalDateTime resolveVisibleSendTime(LocalDateTime sendTime, LocalDate emaDate) {
		if (sendTime == null) {
			return null;
		}
		LocalDate today = LocalDate.now();
		if (emaDate.isAfter(today)) {
			return null;
		}
		if (emaDate.isBefore(today)) {
			return sendTime;
		}
		return sendTime.isAfter(LocalDateTime.now()) ? null : sendTime;
	}

	@Transactional(readOnly = true)
	public EmaRoundDetailResponse getCalendarRoundDetail(String appCode, Long emaRoundId) {
		List<EmaRoundDetailRow> rows = emaRepository.findRoundDetailItems(appCode, emaRoundId);
		if (rows.isEmpty()) {
			throw new CommonException(EmaExceptionCode.EMA_NOT_FOUND);
		}

		EmaRoundDetailRow first = rows.get(0);

		Map<Long, List<EmaRoundDetailRow>> groupedByQuestion = rows.stream()
				.collect(Collectors.groupingBy(EmaRoundDetailRow::questionId));

		List<EmaSummaryResponse.AnswerSummaryDto> answerDtos = groupedByQuestion.entrySet().stream()
				.map(entry -> {
					EmaRoundDetailRow representative = entry.getValue().get(0);
					List<EmaSummaryResponse.ItemSummaryDto> itemDtos = entry.getValue().stream()
							.map(r -> EmaSummaryResponse.ItemSummaryDto.builder()
									.itemId(r.itemId())
									.text(r.itemText())
									.build())
							.toList();

					return EmaSummaryResponse.AnswerSummaryDto.builder()
							.questionId(representative.questionId())
							.questionCode(representative.questionCode())
							.questionText(representative.questionText())
							.selectedItems(itemDtos)
							.build();
				})
				.toList();

		return EmaRoundDetailResponse.builder()
				.emaId(first.emaId())
				.dailySequence(first.dailySequence())
				.emaDate(first.emaDate())
				.sendTime(resolveVisibleSendTime(first.sendTime(), first.emaDate()))
				.startAt(first.startAt())
				.endAt(first.endAt())
				.answers(answerDtos)
				.build();
	}
}
