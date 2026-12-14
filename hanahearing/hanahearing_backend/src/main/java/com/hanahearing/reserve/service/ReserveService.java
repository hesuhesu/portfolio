package com.hanahearing.reserve.service;

import static com.hanahearing.common.utils.FranchiseCodeUtils.isDirectOwnedCenter;

import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.reserve.dto.model.ReserveCardData;
import com.hanahearing.reserve.dto.model.ReserveDetailData;
import com.hanahearing.reserve.dto.model.ReserveValidAtData;
import com.hanahearing.reserve.dto.request.InsertReserveReq;
import com.hanahearing.reserve.dto.request.UpdateReserveReq;
import com.hanahearing.reserve.dto.request.UpdateReserveStatusReq;
import com.hanahearing.reserve.dto.request.ValidReserveAtReq;
import com.hanahearing.reserve.mapper.ReserveMapper;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ReserveService {

	private final ReserveMapper reserveMapper;
	private final ProductMapper productMapper;
	private final SmsScheduledService smsScheduledService;
	private final FranchiseMapper franchiseMapper;
	private final SmsUtil smsUtil;

	@Transactional
	public Long insertReserve(InsertReserveReq req) {
		//		 validAt(ValidReserveAtReq.builder()
		//		 		.reserveId(req.getReserveId())
		//		 		.franchiseId(req.getFranchiseId())
		//		 		.reserveAt(req.getReserveAt())
		//		 		.reserveEndAt(req.getReserveEndAt())
		//		 		.build());

		Long result = reserveMapper.insertReserve(req);

		if (result != 1) {
			throw new CommonException(ExceptionCode.RESERVE_FAILED_INSERT);
		}

		if (req.getHearingAidIdList() != null && !req.getHearingAidIdList().isEmpty()) {
			Long result2 = reserveMapper.insertReserveHearingAidForInsert(req);

			if (result2 != req.getHearingAidIdList().size()) {
				throw new CommonException(ExceptionCode.RESERVE_FAILED_INSERT);
			}
		}

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(
				req.getFranchiseId());

		if (franchiseAligoInfo != null) {
			// 오브젝트 기준으로 비교 통일. 목적 ID 2: 신규상담, 3: 착용
			Boolean isNewConsultation = Objects.equals(req.getPurpose(), 2L);

			// 예약 등록 시 문자(SMS) 예약
			// 방문 24시간 전 문자 전송
			// 예약 일시가 24시간 이내면 즉시 전송
			// 예약 시각이 현재보다 이전이면 금일 방문 안내(R/N)는 sendSmsByReserve 내부에서 등록하지 않는다.
			// Aligo 수신번호 오류는 메뉴 soft-fail (등록 성공 유지)
			smsScheduledService.sendSmsByReserve(req.getCustomerId(), req.getFranchiseId(),
					req.getReserveId(),
					req.getReserveAt(), isNewConsultation, req.getIsSkipSend(), req.getPurpose());

			// 착용 상태일 경우 24시간 후 문자 전송 (D2는 과거 시각이어도 스킵하지 않는다)
			if (Objects.equals(req.getPurpose(), 3L)) {
				smsScheduledService.sendSmsByConsultation(req.getCustomerId(), req.getFranchiseId(),
						req.getReserveId(), "D2", req.getReserveAt(), req.getIsSkipSend());
			}
		}

		return req.getReserveId();
	}

	@Transactional
	public Long updateReserve(UpdateReserveReq req) {
		Long reserveId = req.getReserveId();
		Long franchiseId = req.getFranchiseId();

		ReserveDetailData reserveDetailData = getReserveDetail(reserveId);
		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

		// 수정 시 예약 일시가 바뀐 경우에만 예약 문자 취소·재등록 (내용·목적만 변경 시 중복 발송 방지)
		if (franchiseAligoInfo != null && isReserveDateTimeChanged(reserveDetailData, req)) {
			// 시작/종료 시각 변경 시 기존 R/N·D2 예약 발송은 취소한다.
			// 새 시각이 과거면 R/N은 재등록하지 않고(sendSmsByReserve 스킵), D2는 기존처럼 재등록한다.
			cancelReserveSms(reserveId);
			cancelReserve2Sms(reserveId);

			// 방문안함, 예약취소 상태가 아니라면 문자 재설정 (두 상태 모두 제외)
			if (reserveDetailData.getStatus() != 3 && reserveDetailData.getStatus() != 4) {
				Boolean isNewConsultation = Objects.equals(req.getPurpose(), 2L);

				smsScheduledService.sendSmsByReserve(reserveDetailData.getCustomerId(),
						franchiseId, reserveId, req.getReserveAt(), isNewConsultation,
						req.getIsSkipSend(), req.getPurpose());

				// 추가로 예약 목적이 착용일 경우 24시간 후 문자 전송
				if (Objects.equals(req.getPurpose(), 3L)) {
					smsScheduledService.sendSmsByConsultation(reserveDetailData.getCustomerId(),
							franchiseId, reserveId, "D2", req.getReserveAt(), req.getIsSkipSend());
				}
			}
		}

		Long result = reserveMapper.updateReserve(req);

		if (result != 1) {
			throw new CommonException(ExceptionCode.RESERVE_FAILED_UPDATE);
		}

		reserveMapper.deleteReserveHearingAid(reserveId);

		if (req.getHearingAidIdList() != null && !req.getHearingAidIdList().isEmpty()) {
			Long result2 = reserveMapper.insertReserveHearingAidForUpdate(req);

			if (result2 != req.getHearingAidIdList().size()) {
				throw new CommonException(ExceptionCode.RESERVE_FAILED_UPDATE);
			}
		}

		// 목적·일시 변경 후 만족도(S) 재동기화. status는 updateReserve에서 변경되지 않으므로 before 기준.
		if (franchiseAligoInfo != null) {
			if (isReserveDateTimeChanged(reserveDetailData, req)
					|| !Objects.equals(reserveDetailData.getPurpose(), req.getPurpose())) {
				cancelSatisfactionSms(reserveId);
			}
			syncSatisfactionSms(reserveDetailData, req.getPurpose(), reserveDetailData.getStatus(),
					req.getIsSkipSend());
		}

		return reserveId;
	}

	@Transactional
	public void deleteReserve(Long reserveId) {
		reserveMapper.deleteReserveHearingAid(reserveId);

		cancelReserveSms(reserveId);
		cancelReserve2Sms(reserveId);
		cancelSatisfactionSms(reserveId);

		reserveMapper.deleteReserve(reserveId);
	}

	@Transactional
	public void updateReserveStatus(UpdateReserveStatusReq req) {
		Long reserveId = req.getReserveId();

		Long result = reserveMapper.updateReserveStatus(req);

		if (result != 1) {
			switch (req.getNewStatus().intValue()) {
				case 2 -> throw new CommonException(ExceptionCode.RESERVE_FAILED_STATUS_CONFIRM);
				case 3 -> throw new CommonException(ExceptionCode.RESERVE_FAILED_STATUS_NO_SHOW);
				case 4 -> throw new CommonException(ExceptionCode.RESERVE_FAILED_STATUS_CANCEL);
				default -> throw new CommonException(ExceptionCode.RESERVE_FAILED_UPDATE);
			}
		}

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(
				req.getFranchiseId());

		if (franchiseAligoInfo == null) {
			log.warn("[SMS] skip all reserve SMS: no Aligo account franchiseId={} reserveId={}",
					req.getFranchiseId(), reserveId);
		}

		if (franchiseAligoInfo != null) {
			// 사전 예약 문자(R/N), 착용 검사/상담(D2) 취소. S는 syncSatisfactionSms에서 처리.
			cancelReserveSms(reserveId);
			cancelReserve2Sms(reserveId);

			ReserveDetailData reserveDetailData = getReserveDetail(reserveId);

			// D2(착용 검사/상담): 방문확인(2) + 착용(3)일 때만 재설정.
			// 사전 예약 문자(R/N)는 신규 등록에서만 세팅되므로 여기서 재설정하지 않음.
			if (Objects.equals(req.getNewStatus(), 2L)
					&& Objects.equals(reserveDetailData.getPurpose(), 3L)) {
				smsScheduledService.sendSmsByConsultation(reserveDetailData.getCustomerId(),
						reserveDetailData.getFranchiseId(), reserveId, "D2", reserveDetailData.getReserveAt(),
						req.getIsSkipSend());
			}

			// 만족도 조사(S): 방문확인(2) + 착용(3) + 직영만. 그 외 상태면 대기 중인 S만 취소
			syncSatisfactionSms(reserveDetailData, reserveDetailData.getPurpose(), req.getNewStatus(),
					req.getIsSkipSend());
		}
	}

	public List<ReserveCardData> getReserveForCustomerMiddleCard(GetCustomerMiddleCardReq req) {
		List<ReserveCardData> reserveCardDataList =
				reserveMapper.getReserveForCustomerMiddleCard(req);

		// 보청기 상품 정보 불러오기
		reserveCardDataList.forEach(reserveCardData ->
				reserveCardData.getHearingAidInfoList().forEach(aid -> aid.setProductDetailData(
						productMapper.findProductInfoByProductId(aid.getProductId())
				))
		);

		return reserveCardDataList;
	}

	public String validAt(ValidReserveAtReq req) {
		LocalDateTime startAt = req.getReserveAt();
		LocalDateTime endAt = req.getReserveEndAt();

		// 30분 단위 슬롯 생성
		List<LocalDateTime> slots = new ArrayList<>();
		LocalDateTime slotStart = startAt.truncatedTo(ChronoUnit.MINUTES)
				.withMinute(startAt.getMinute() / 30 * 30); // 30분 단위 맞춤

		while (slotStart.isBefore(endAt)) {
			slots.add(slotStart);
			slotStart = slotStart.plusMinutes(30);
		}

		// 슬롯별 예약 수 카운트 맵 초기화
		Map<LocalDateTime, Integer> slotCounts = new HashMap<>();
		for (LocalDateTime slot : slots) {
			slotCounts.put(slot, 0);
		}

		List<ReserveValidAtData> existingReserves = reserveMapper.getReserveTimesForValidAt(req);

		// 기존 예약들을 슬롯별로 분배해서 카운트 증가
		for (ReserveValidAtData r : existingReserves) {
			LocalDateTime rStart = r.getReserveAt();
			LocalDateTime rEnd = r.getReserveEndAt();

			// 겹치는 슬롯만 카운트
			for (LocalDateTime slot : slots) {
				LocalDateTime slotEnd = slot.plusMinutes(30);
				if (rEnd.isAfter(slot) && rStart.isBefore(slotEnd)) {
					slotCounts.put(slot, slotCounts.get(slot) + 1);
				}
			}
		}

		// 각 슬롯별 예약 수가 최대 허용 개수 초과 여부 체크
		for (int count : slotCounts.values()) {
			if (count >= 2) {
				//예약 불가
				throw new CommonException(ExceptionCode.RESERVE_FAILED_ALREADY_RESERVED);
			}
		}

		// 예약 가능
		return "가능한 예약 일시입니다.";
	}

	private ReserveDetailData getReserveDetail(Long reserveId) {
		ReserveDetailData reserveDetailData = reserveMapper.getReserveDetail(reserveId);

		// 보청기 상품 정보 불러오기
		if (reserveDetailData.getHearingAidInfoList() != null) {
			reserveDetailData.getHearingAidInfoList().forEach(aid -> aid.setProductDetailData(
					productMapper.findProductInfoByProductId(aid.getProductId())
			));
		}

		return reserveDetailData;
	}

	private void cancelReserveSms(Long reserveId) {
		ReserveDetailData reserveDetailData = reserveMapper.getReserveDetail(reserveId);
		String type = Objects.equals(reserveDetailData.getPurpose(), 2L) ? "N" : "R";

		String msgId = smsUtil.getSmsReserveMessageMsgIdOne(type, reserveId);
		Long franchiseId = reserveMapper.getFranchiseIdByReserveId(reserveId);

		if (msgId != null) {
			smsUtil.cancelSmsReserveMessage(msgId, franchiseId);
		}
	}

	private void cancelReserve2Sms(Long reserveId) {
		String msgId = smsUtil.getSmsReserveMessageMsgIdOne("D2", reserveId);
		Long franchiseId = reserveMapper.getFranchiseIdByReserveId(reserveId);

		if (msgId != null) {
			smsUtil.cancelSmsReserveMessage(msgId, franchiseId);
		}
	}

	/** 만족도 조사(S): 방문확인+착용+직영이면 예약, 아니면 대기 중 S 취소 */
	private void syncSatisfactionSms(ReserveDetailData reserve, Long purpose, Long newStatus,
			Boolean isSkipSend) {
		boolean directOwned = isDirectOwnedFranchise(reserve.getFranchiseId());
		boolean statusOk = Objects.equals(newStatus, 2L);
		boolean purposeOk = Objects.equals(purpose, 3L);
		boolean eligible = statusOk && purposeOk && directOwned;

		if (!eligible) {
			cancelSatisfactionSms(reserve.getReserveId());
			return;
		}

		smsScheduledService.sendSmsBySatisfaction(
				reserve.getCustomerId(),
				reserve.getFranchiseId(),
				reserve.getReserveId(),
				reserve.getReserveAt(),
				isSkipSend);
	}

	private void cancelSatisfactionSms(Long reserveId) {
		String msgId = smsUtil.getSmsReserveMessageMsgIdOne("S", reserveId);
		Long franchiseId = reserveMapper.getFranchiseIdByReserveId(reserveId);
		if (msgId != null) {
			smsUtil.cancelSmsReserveMessage(msgId, franchiseId);
		}
	}

	private boolean isDirectOwnedFranchise(Long franchiseId) {
		if (franchiseId == null) {
			return false;
		}
		Franchise franchise = franchiseMapper.getFranchiseDetail(Math.toIntExact(franchiseId));
		return franchise != null && isDirectOwnedCenter(franchise.getFranchiseCode());
	}

	/** 예약 수정 시 reserveAt·reserveEndAt 중 하나라도 변경되었는지 */
	private boolean isReserveDateTimeChanged(ReserveDetailData before, UpdateReserveReq after) {
		return !Objects.equals(before.getReserveAt(), after.getReserveAt())
				|| !Objects.equals(before.getReserveEndAt(), after.getReserveEndAt());
	}
}
