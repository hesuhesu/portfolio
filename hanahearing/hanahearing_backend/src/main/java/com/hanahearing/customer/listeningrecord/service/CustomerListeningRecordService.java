package com.hanahearing.customer.listeningrecord.service;

import com.hanahearing.customer.listeningrecord.dto.model.ListeningRecordCardData;
import com.hanahearing.customer.listeningrecord.dto.model.CustomerListeningRecordRoundRow;
import com.hanahearing.customer.listeningrecord.dto.model.CustomerListeningRecordSummaryRow;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.listeningrecord.dto.request.GetCustomerListeningRecordRequest;
import com.hanahearing.customer.listeningrecord.dto.response.CustomerListeningRecordListResponse;
import com.hanahearing.customer.listeningrecord.dto.response.CustomerListeningRecordListResponse.DayResponse;
import com.hanahearing.customer.listeningrecord.dto.response.CustomerListeningRecordListResponse.RoundResponse;
import com.hanahearing.customer.listeningrecord.dto.response.CustomerListeningRecordRoundDetailResponse;
import com.hanahearing.customer.listeningrecord.dto.response.CustomerListeningRecordRoundDetailResponse.AnswerSummaryResponse;
import com.hanahearing.customer.listeningrecord.dto.response.CustomerListeningRecordRoundDetailResponse.ItemSummaryResponse;
import com.hanahearing.customer.listeningrecord.enums.CustomerListeningRecordFilter;
import com.hanahearing.customer.listeningrecord.enums.CustomerListeningRecordRoundStatus;
import com.hanahearing.customer.listeningrecord.mapper.CustomerListeningRecordMapper;
import com.hanahearing.customer.mobileappcode.dto.MoAppCodeSummary;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 고객 청취기록(EMA) 직원 조회 서비스 */
@Service
@RequiredArgsConstructor
public class CustomerListeningRecordService {

	private static final int PRACTICE_SEQUENCE = 0;

	private final CustomerListeningRecordMapper customerListeningRecordMapper;

	@Transactional(readOnly = true)
	public CustomerListeningRecordListResponse getListeningRecords(
			Long customerId,
			GetCustomerListeningRecordRequest request) {
		MoAppCodeSummary appCode = customerListeningRecordMapper.selectMoAppCodeByCustomerId(customerId);
		if (appCode == null || appCode.getAppCodeId() == null) {
			return CustomerListeningRecordListResponse.builder()
					.hasAppCode(false)
					.days(List.of())
					.practiceRounds(List.of())
					.build();
		}

		CustomerListeningRecordFilter filter = CustomerListeningRecordFilter.from(request.getFilter());
		LocalDate startDate = resolveStartDate(filter);
		LocalDate endDate = resolveEndDate(filter);

		RoundResponse practice = buildPracticeRound(appCode, customerListeningRecordMapper
				.selectLatestPracticeRoundByAppCodeId(appCode.getAppCodeId()));

		List<CustomerListeningRecordRoundRow> practiceRows =
				customerListeningRecordMapper.selectPracticeRoundsByAppCodeIdAndDateRange(
						appCode.getAppCodeId(), startDate, endDate);
		List<RoundResponse> practiceRounds = practiceRows.stream()
				.map(this::buildPracticeRoundResponse)
				.toList();

		List<CustomerListeningRecordRoundRow> roundRows =
				customerListeningRecordMapper.selectRoundsByAppCodeIdAndDateRange(
						appCode.getAppCodeId(), startDate, endDate);

		List<DayResponse> days = buildDayResponses(filter, roundRows);

		return CustomerListeningRecordListResponse.builder()
				.hasAppCode(true)
				.tutorialEmaCompletedAt(appCode.getTutorialEmaCompletedAt())
				.practice(practice)
				.practiceRounds(practiceRounds)
				.days(days)
				.build();
	}

	@Transactional(readOnly = true)
	public CustomerListeningRecordRoundDetailResponse getRoundDetail(
			Long customerId,
			Long emaRoundId) {
		if (!customerListeningRecordMapper.existsRoundByCustomerIdAndRoundId(customerId, emaRoundId)) {
			throw new CommonException(ExceptionCode.LISTENING_RECORD_ROUND_NOT_FOUND);
		}

		List<CustomerListeningRecordSummaryRow> rows =
				customerListeningRecordMapper.selectSummaryRowsByRoundId(emaRoundId);

		Long emaId = null;
		Integer dailySequence = null;
		LocalDate emaDate = null;
		List<AnswerSummaryResponse> answers = List.of();

		if (!rows.isEmpty()) {
			CustomerListeningRecordSummaryRow first = rows.get(0);
			emaId = first.getEmaId();
			dailySequence = first.getDailySequence();
			emaDate = first.getEmaDate();

			Map<Long, List<CustomerListeningRecordSummaryRow>> groupedByQuestion = rows.stream()
					.collect(Collectors.groupingBy(CustomerListeningRecordSummaryRow::getQuestionId, LinkedHashMap::new,
							Collectors.toList()));

			answers = groupedByQuestion.values().stream()
					.map(questionRows -> {
						CustomerListeningRecordSummaryRow representative = questionRows.get(0);
						List<ItemSummaryResponse> items = questionRows.stream()
								.map(row -> ItemSummaryResponse.builder()
										.itemId(row.getItemId())
										.text(row.getItemText())
										.build())
								.toList();
						return AnswerSummaryResponse.builder()
								.questionId(representative.getQuestionId())
								.questionCode(representative.getQuestionCode())
								.questionText(representative.getQuestionText())
								.selectedItems(items)
								.build();
					})
					.toList();
		}

		return CustomerListeningRecordRoundDetailResponse.builder()
				.emaId(emaId)
				.dailySequence(dailySequence)
				.emaDate(emaDate)
				.answers(answers)
				.comment(customerListeningRecordMapper.selectCommentByRoundId(emaRoundId))
				.recordUrl(customerListeningRecordMapper.selectRecordUrlByRoundId(emaRoundId))
				.commentRecordUrl(customerListeningRecordMapper.selectCommentRecordUrlByRoundId(emaRoundId))
				.build();
	}

	/** 고객 상세 중앙 통합 카드 — 완료된 EMA 회차 목록 */
	@Transactional(readOnly = true)
	public List<ListeningRecordCardData> getListeningRecordForCustomerMiddleCard(
			GetCustomerMiddleCardReq req) {
		if (req.getCustomerId() == null) {
			return List.of();
		}
		MoAppCodeSummary appCode =
				customerListeningRecordMapper.selectMoAppCodeByCustomerId(req.getCustomerId());
		if (appCode == null || appCode.getAppCodeId() == null) {
			return List.of();
		}
		return customerListeningRecordMapper.selectListeningRecordCardsByCustomerId(
				req.getCustomerId(),
				req.getKeyword());
	}

	private RoundResponse buildPracticeRound(MoAppCodeSummary appCode, CustomerListeningRecordRoundRow row) {
		if (row != null) {
			return buildPracticeRoundResponse(row);
		}

		if (appCode.getTutorialEmaCompletedAt() != null) {
			return RoundResponse.builder()
					.dailySequence(PRACTICE_SEQUENCE)
					.label("연습")
					.endAt(appCode.getTutorialEmaCompletedAt())
					.status(CustomerListeningRecordRoundStatus.C.getCode())
					.statusName(CustomerListeningRecordRoundStatus.C.getName())
					.build();
		}

		return RoundResponse.builder()
				.dailySequence(PRACTICE_SEQUENCE)
				.label("연습")
				.status(CustomerListeningRecordRoundStatus.U.getCode())
				.statusName(CustomerListeningRecordRoundStatus.U.getName())
				.build();
	}

	private RoundResponse buildPracticeRoundResponse(CustomerListeningRecordRoundRow row) {
		CustomerListeningRecordRoundStatus status = resolveStatus(row);
		return RoundResponse.builder()
				.emaRoundId(row.getEmaRoundId())
				.dailySequence(PRACTICE_SEQUENCE)
				.label("연습")
				.emaDate(row.getEmaDate())
				.startAt(row.getStartAt())
				.endAt(row.getEndAt())
				.status(status.getCode())
				.statusName(status.getName())
				.build();
	}

	private List<DayResponse> buildDayResponses(
			CustomerListeningRecordFilter filter,
			List<CustomerListeningRecordRoundRow> roundRows) {
		Map<LocalDate, List<CustomerListeningRecordRoundRow>> roundsByDate = roundRows.stream()
				.collect(Collectors.groupingBy(CustomerListeningRecordRoundRow::getEmaDate, LinkedHashMap::new,
						Collectors.toList()));

		List<LocalDate> targetDates = new ArrayList<>(roundsByDate.keySet());
		if (filter == CustomerListeningRecordFilter.TODAY && targetDates.isEmpty()) {
			targetDates.add(LocalDate.now());
		}

		return targetDates.stream()
				.sorted(Comparator.reverseOrder())
				.map(date -> buildDayResponse(date, roundsByDate.getOrDefault(date, List.of())))
				.toList();
	}

	private DayResponse buildDayResponse(LocalDate emaDate, List<CustomerListeningRecordRoundRow> rows) {
		Map<Integer, CustomerListeningRecordRoundRow> roundMap = rows.stream()
				.collect(Collectors.toMap(
						CustomerListeningRecordRoundRow::getDailySequence,
						row -> row,
						(existing, replacement) -> replacement));

		Map<Integer, LocalDateTime> sendTimeMap = customerListeningRecordMapper
				.selectScheduledSendTimesByDate(emaDate).stream()
				.collect(Collectors.toMap(
						CustomerListeningRecordRoundRow::getDailySequence,
						CustomerListeningRecordRoundRow::getSendTime,
						(existing, replacement) -> replacement));

		List<RoundResponse> rounds = new ArrayList<>();
		int completedCount = 0;
		for (int sequence = 1; sequence <= 4; sequence++) {
			CustomerListeningRecordRoundRow row = roundMap.get(sequence);
			CustomerListeningRecordRoundStatus status = resolveStatus(row);
			if (status == CustomerListeningRecordRoundStatus.C) {
				completedCount++;
			}
			rounds.add(RoundResponse.builder()
					.emaRoundId(row != null ? row.getEmaRoundId() : null)
					.dailySequence(sequence)
					.label(sequence + "차")
					.sendTime(sendTimeMap.get(sequence))
					.startAt(row != null ? row.getStartAt() : null)
					.endAt(row != null ? row.getEndAt() : null)
					.status(status.getCode())
					.statusName(status.getName())
					.build());
		}

		return DayResponse.builder()
				.emaDate(emaDate)
				.completedCount(completedCount)
				.rounds(rounds)
				.build();
	}

	private CustomerListeningRecordRoundStatus resolveStatus(CustomerListeningRecordRoundRow row) {
		if (row == null || row.getStartAt() == null) {
			return CustomerListeningRecordRoundStatus.U;
		}
		if (row.getEndAt() != null) {
			return CustomerListeningRecordRoundStatus.C;
		}
		return CustomerListeningRecordRoundStatus.A;
	}

	private LocalDate resolveStartDate(CustomerListeningRecordFilter filter) {
		return switch (filter) {
			case TODAY -> LocalDate.now();
			case MONTH -> YearMonth.now().atDay(1);
			case ALL -> null;
		};
	}

	private LocalDate resolveEndDate(CustomerListeningRecordFilter filter) {
		return switch (filter) {
			case TODAY -> LocalDate.now();
			case MONTH -> YearMonth.now().atEndOfMonth();
			case ALL -> null;
		};
	}
}
