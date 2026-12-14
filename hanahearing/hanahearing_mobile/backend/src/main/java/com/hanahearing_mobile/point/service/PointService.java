package com.hanahearing_mobile.point.service;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.common.exception.failure.FieldViolation;
import com.hanahearing_mobile.ema.mapper.EmaMapper;
import com.hanahearing_mobile.point.domain.PointBalance;
import com.hanahearing_mobile.point.domain.PointCashExchange;
import com.hanahearing_mobile.point.domain.PointHistory;
import com.hanahearing_mobile.point.domain.PointPurpose;
import com.hanahearing_mobile.point.dto.request.CashExchangeRequest;
import com.hanahearing_mobile.point.dto.request.GetPointHistoryRequest;
import com.hanahearing_mobile.point.dto.response.CashExchangeResponse;
import com.hanahearing_mobile.point.dto.response.GetMyPointResponse;
import com.hanahearing_mobile.point.dto.response.GetPointHistoryResponse;
import com.hanahearing_mobile.point.dto.response.GetPointConfigResponse;
import com.hanahearing_mobile.point.dto.response.GetPointSummaryResponse;
import com.hanahearing_mobile.point.dto.response.PointHistoryItemResponse;
import com.hanahearing_mobile.point.dto.response.PointMilestoneResponse;
import com.hanahearing_mobile.point.event.PointEarnCommand;
import com.hanahearing_mobile.point.event.PointUseCommand;
import com.hanahearing_mobile.point.exception.PointExceptionCode;
import com.hanahearing_mobile.point.mapper.PointMapper;
import com.hanahearing_mobile.point.policy.GiftCatalogPolicy;
import com.hanahearing_mobile.point.policy.PointMilestonePolicy;
import com.hanahearing_mobile.point.repository.PointBalanceRepository;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 포인트 조회·적립·사용 — 트랜잭션 경계·도메인 호출·영속성 위임 */
@Service
@RequiredArgsConstructor
public class PointService {

	private final PointBalanceRepository pointBalanceRepository;
	private final MoAppCodeAuthMapper moAppCodeAuthMapper;
	private final PointMapper pointMapper;
	private final EmaMapper emaMapper;

	@Transactional(readOnly = true)
	public GetMyPointResponse getMyPoint(String code) {
		Long appCodeId = moAppCodeAuthMapper.selectAppCodeIdByCode(code);
		if (appCodeId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}
		return getMyPoint(appCodeId);
	}

	@Transactional(readOnly = true)
	public GetMyPointResponse getMyPoint(Long appCodeId) {
		long balance = pointBalanceRepository.findEffectiveBalance(appCodeId);
		return GetMyPointResponse.builder()
				.balance(balance)
				.build();
	}

	@Transactional(readOnly = true)
	public GetPointHistoryResponse getPointHistory(String code, GetPointHistoryRequest request) {
		Long appCodeId = resolveAppCodeId(code);
		int offset = request.getOffset();
		int limit = request.getLimit();
		long total = pointMapper.countHistoryByAppCodeId(appCodeId);
		LocalDate today = LocalDate.now();

		List<PointHistoryItemResponse> content = pointMapper
				.selectHistoryByAppCodeId(appCodeId, offset, limit)
				.stream()
				.map(history -> PointHistoryPresenter.toResponse(history, today))
				.toList();

		return GetPointHistoryResponse.builder()
				.content(content)
				.totalElements(total)
				.hasMore(offset + content.size() < total)
				.build();
	}

	@Transactional(readOnly = true)
	public GetPointConfigResponse getPointConfig() {
		return GetPointConfigResponse.builder()
				.emaCompletePoints(pointMapper.selectPointConfigValue("EMA_COMPLETE"))
				.emaCommentPoints(pointMapper.selectPointConfigValue("EMA_COMMENT"))
				.build();
	}

	@Transactional(readOnly = true)
	public GetPointSummaryResponse getPointSummary(String code) {
		Long appCodeId = resolveAppCodeId(code);
		int totalCompletedRounds = emaMapper.countCompletedRoundsByAppCodeId(appCodeId);

		List<PointMilestoneResponse> milestones = List.of(
				buildMilestone(
						PointMilestonePolicy.MILESTONE_ROUND_100,
						pointMapper.selectPointConfigValue("MILESTONE_BONUS_100"),
						totalCompletedRounds),
				buildMilestone(
						PointMilestonePolicy.MILESTONE_ROUND_200,
						pointMapper.selectPointConfigValue("MILESTONE_BONUS_200"),
						totalCompletedRounds));

		return GetPointSummaryResponse.builder()
				.totalCompletedRounds(totalCompletedRounds)
				.milestones(milestones)
				.build();
	}

	@Transactional
	public void earn(PointEarnCommand command) {
		if (command.amount() <= 0) {
			throw CommonException.of(
					PointExceptionCode.INVALID_AMOUNT,
					FieldViolation.invalidFormat("amount", String.valueOf(command.amount())));
		}

		String appCode = resolveAppCode(command.appCodeId());
		PointBalance balance = pointBalanceRepository.lockOrCreate(command.appCodeId(), appCode);
		String detail = PointHistory.composeDetail(command.purpose(), command.detail());
		PointHistory history = balance.earn(command.amount(), PointPurpose.EARN, detail);
		history.markCreatedNow();
		pointBalanceRepository.save(balance, history);
	}

	@Transactional
	public void use(PointUseCommand command) {
		if (command.amount() <= 0) {
			throw CommonException.of(
					PointExceptionCode.INVALID_AMOUNT,
					FieldViolation.invalidFormat("amount", String.valueOf(command.amount())));
		}

		String appCode = resolveAppCode(command.appCodeId());
		PointBalance balance = pointBalanceRepository.lockOrCreate(command.appCodeId(), appCode);
		if (!balance.canDeduct(command.amount())) {
			throw CommonException.of(
					PointExceptionCode.INSUFFICIENT_BALANCE,
					FieldViolation.insufficientBalance(
							String.valueOf(command.amount()),
							String.valueOf(balance.effectiveBalance())));
		}

		String detail = PointHistory.composeDetail(command.purpose(), command.detail());
		PointHistory history = balance.redeem(
				command.giftCouponId(), command.amount(), PointPurpose.EXCHANGE, detail);
		history.markCreatedNow();
		pointBalanceRepository.save(balance, history);
	}

	/** 포인트 현금 환전 신청 — 즉시 차감·신청 저장·이력 기록 (1P = 1원) */
	@Transactional
	public CashExchangeResponse cashExchange(String code, CashExchangeRequest request) {
		if (request.getAmount() < GiftCatalogPolicy.CASH_EXCHANGE_MIN_POINTS) {
			throw CommonException.of(
					PointExceptionCode.INVALID_AMOUNT,
					FieldViolation.invalidFormat(
							"amount", String.valueOf(request.getAmount())));
		}

		Long appCodeId = resolveAppCodeId(code);
		String appCode = resolveAppCode(appCodeId);
		PointBalance balance = pointBalanceRepository.lockOrCreate(appCodeId, appCode);
		if (!balance.canDeduct(request.getAmount())) {
			throw CommonException.of(
					PointExceptionCode.INSUFFICIENT_BALANCE,
					FieldViolation.insufficientBalance(
							String.valueOf(request.getAmount()),
							String.valueOf(balance.effectiveBalance())));
		}

		PointCashExchange exchange = PointCashExchange.builder()
				.appCodeId(appCodeId)
				.bank(request.getBank().trim())
				.accountName(request.getAccountName().trim())
				.accountNumber(request.getAccountNumber().trim())
				.exchangePoints(request.getAmount())
				.status(GiftCatalogPolicy.CASH_EXCHANGE_STATUS_REQUESTED)
				.build();
		exchange.markRequestedNow();
		pointMapper.insertPointCashExchange(exchange);

		PointHistory history = balance.redeem(
				null,
				request.getAmount(),
				PointPurpose.EXCHANGE,
				GiftCatalogPolicy.CASH_EXCHANGE_HISTORY_DETAIL);
		history.markCreatedNow();
		pointBalanceRepository.save(balance, history);

		pointMapper.updatePointCashExchangeHistoryId(
				exchange.getPointCashExchangeId(), history.getPointHistoryId());

		return CashExchangeResponse.builder()
				.exchangedPoints(request.getAmount())
				.remainingBalance(balance.effectiveBalance())
				.build();
	}

	private PointMilestoneResponse buildMilestone(int target, long bonus, int completed) {
		int remaining = Math.max(target - completed, 0);
		return PointMilestoneResponse.builder()
				.targetRounds(target)
				.bonusPoints(bonus)
				.remainingRounds(remaining)
				.build();
	}

	private Long resolveAppCodeId(String code) {
		Long appCodeId = moAppCodeAuthMapper.selectAppCodeIdByCode(code);
		if (appCodeId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}
		return appCodeId;
	}

	private String resolveAppCode(Long appCodeId) {
		String code = moAppCodeAuthMapper.selectCodeByAppCodeId(appCodeId);
		if (code == null || code.isBlank()) {
			throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
		}
		return code;
	}
}
