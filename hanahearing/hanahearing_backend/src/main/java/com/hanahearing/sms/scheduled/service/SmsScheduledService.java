package com.hanahearing.sms.scheduled.service;

import static com.hanahearing.common.utils.StringProcessingUtils.formatPhoneNumber;

import com.hanahearing.common.utils.RequestContext;
import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.domain.SmsFranchiseBrandTemplate;
import com.hanahearing.domain.SmsFranchiseKakaoTemplate;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.HandleSmsException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageCancelRes;
import com.hanahearing.sms.aligo.dto.response.MessageDetailRes;
import com.hanahearing.sms.common.mapper.SmsMapper;
import com.hanahearing.sms.kakao.alim.KakaoMessageService;
import com.hanahearing.sms.kakao.alim.dto.request.SendKakaoMessageRequest;
import com.hanahearing.sms.kakao.alim.dto.response.KakaoMessageSendResponse;
import com.hanahearing.sms.kakao.alim.mapper.KakaoMessageMapper;
import com.hanahearing.sms.kakao.brand.BrandMessageService;
import com.hanahearing.sms.kakao.brand.dto.request.SendBrandMessageRequest;
import com.hanahearing.sms.kakao.brand.dto.response.BrandMessageSendResponse;
import com.hanahearing.sms.kakao.brand.mapper.BrandMessageMapper;
import com.hanahearing.sms.scheduled.dto.model.SmsScheduledItemData;
import com.hanahearing.sms.scheduled.dto.request.CancelScheduleReq;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.sms.scheduled.dto.request.GetSmsScheduledFormReq;
import com.hanahearing.sms.scheduled.dto.request.GetSmsScheduledReq;
import com.hanahearing.sms.scheduled.dto.request.ToggleSmsScheduledActiveReq;
import com.hanahearing.sms.scheduled.dto.request.UpdateSmsScheduledFormReq;
import com.hanahearing.sms.scheduled.dto.response.GetSmsScheduledFormRes;
import com.hanahearing.sms.scheduled.dto.response.GetSmsScheduledRes;
import com.hanahearing.sms.scheduled.mapper.SmsScheduledMapper;
import com.hanahearing.sms.senderNumbers.mapper.SmsSenderNumbersMapper;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class SmsScheduledService {

	private final CustomerService customerService;
	private final SmsScheduledMapper smsScheduledMapper;
	private final SmsSenderNumbersMapper smsSenderNumbersMapper;
	private final FranchiseMapper franchiseMapper;
	private final SmsUtil smsUtil;
	private final KakaoMessageService kakaoMessageService;
	private final KakaoMessageMapper kakaoMessageMapper;
	private final BrandMessageService brandMessageService;
	private final BrandMessageMapper brandMessageMapper;
	private final SmsMapper smsMapper;

	private static final Map<String, String> SMS_SCHEDULED_LIST_SORT = Map.ofEntries(
			Map.entry("reserveAt", "s.reserve_at"),
			Map.entry("createdAt", "s.created_at"),
			Map.entry("type", "s.type"),
			Map.entry("franchiseName", ListSortUtils.text("f.center_name")),
			Map.entry("sendChannel", "s.send_channel"),
			Map.entry("deleteFlag", "(s.deleted_at IS NOT NULL)"),
			// 고객명·수신번호는 목록 보강 조회와 동일 기준의 서브쿼리로 정렬
			Map.entry(
					"customerName",
					ListSortUtils.text(
							"(SELECT COALESCE(c.alias, c.name) FROM customer c"
									+ " WHERE c.customer_id::text = ANY(string_to_array(s.customer_id, '|'))"
									+ " ORDER BY c.customer_id LIMIT 1)")),
			Map.entry(
					"receiverNumber",
					ListSortUtils.text(
							"(SELECT cpn.number FROM customer_phone_number cpn"
									+ " WHERE cpn.customer_id::text = ANY(string_to_array(s.customer_id, '|'))"
									+ " ORDER BY cpn.default_flag DESC NULLS LAST, cpn.customer_phone_number_id ASC"
									+ " LIMIT 1)")));

	public GetSmsScheduledRes getSmsScheduled(GetSmsScheduledReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				SMS_SCHEDULED_LIST_SORT,
				"s.created_at DESC, s.sms_id DESC"));
		List<SmsScheduledItemData> dataList = smsScheduledMapper.getSms(req);

		// 고객명·수신번호(기본연락처) 보강 — 발송 시 사용하는 번호와 동일 기준
		dataList.forEach(data -> {
			List<String> customerNameList =
					smsScheduledMapper.getSmsCustomerNameList(data.getCustomerIdString());
			data.setCustomerNameList(customerNameList);

			String receiverNumber =
					smsScheduledMapper.getSmsReceiverNumber(data.getCustomerIdString());
			data.setReceiverNumber(
					receiverNumber != null ? formatPhoneNumber(receiverNumber) : null);
		});

		Long total = smsScheduledMapper.getSmsCount(req);
		Boolean isEnable = smsScheduledMapper.getSmsIsEnable(req.getFranchiseId(), req.getType());

		return GetSmsScheduledRes.builder()
				.dataList(dataList)
				.total(total)
				.isEnable(isEnable)
				.build();
	}

	public MessageDetailRes getSmsScheduledDetail(String msgId, Long franchiseId) {
		return smsUtil.getSmsMessageDetail(msgId, franchiseId);
	}

	@Transactional
	public String cancelSmsScheduled(CancelScheduleReq req) {

		List<String> msgIdList = req.getMsgIdList();

		Long franchiseId = req.getFranchiseId();

		msgIdList.forEach(msgId -> {
			MessageCancelRes cancelResult = smsUtil.cancelSmsReserveMessage(msgId, franchiseId);

			if (Objects.equals(cancelResult.getResultCode(), 1)) {
				smsScheduledMapper.cancelSmsScheduled(msgId);
			}
		});

		return "취소되었습니다.";
	}

	public GetSmsScheduledFormRes getSmsScheduledForm(GetSmsScheduledFormReq req) {
		GetSmsScheduledFormRes result = smsScheduledMapper.getSmsScheduledForm(req);

		if (result == null) {
			throw new CommonException(ExceptionCode.SMS_NO_SCHEDULED_FORM);
		}

		Boolean isEnable = smsScheduledMapper.getSmsIsEnable(req.getFranchiseId(), req.getType());
		result.setIsEnable(isEnable);

		return result;
	}

	@Transactional
	public void editSmsScheduledForm(UpdateSmsScheduledFormReq req) {
		GetSmsScheduledFormReq getSmsScheduledFormReq = GetSmsScheduledFormReq.builder()
				.type(req.getType())
				.franchiseId(req.getFranchiseId())
				.build();

		GetSmsScheduledFormRes form = smsScheduledMapper.getSmsScheduledForm(getSmsScheduledFormReq);

		// 이전 예약 문구가 없을 경우 신규 생성
		if (form == null) {
			Long result = smsScheduledMapper.insertSmsScheduledForm(req);

			if (result != 1) {
				throw new CommonException(ExceptionCode.SMS_FAILED_EDIT_FORM);
			}
		}
		// 이전 예약 문구가 있을 경우 수정
		else {
			Long result = smsScheduledMapper.updateSmsScheduledForm(req);

			if (result != 1) {
				throw new CommonException(ExceptionCode.SMS_FAILED_EDIT_FORM);
			}
		}
	}

	@Transactional
	public String toggleSmsScheduledActive(ToggleSmsScheduledActiveReq req) {
		Long result = smsScheduledMapper.toggleSmsScheduledActive(req);

		if (result != 1) {
			throw new CommonException(ExceptionCode.SMS_FAILED_TOGGLE_AUTO_SEND);
		}

		return "변경되었습니다.";
	}

	/**
	 * 예약(예약 - "R", 신규 상담 - "N") 등록 시 문자(SMS) 예약 <p/>방문 24시간 전 문자 전송 <p/>예약 일시가 24시간 이내면 즉시 전송
	 * <p/>예약 시각(LocalDateTime 전체)이 현재보다 이전이면 금일 방문 안내(R/N)를 등록하지 않는다.
	 * INSERT와 수정(시작/종료 시각 변경) 모두 이 메서드를 경유한다.
	 */
	public void sendSmsByReserve(Long customerId, Long franchiseId,
			Long reserveId, LocalDateTime time, Boolean isNewConsultation, Boolean isSkipSend,
			Long purpose) {
		String smsType = isNewConsultation ? "N" : "R";
		String purposeText = com.hanahearing.reserve.domain.ReservePurpose.smsLabelOf(purpose);

		// 문자 예약 시간 지정
		DateTimeFormatter senddateFormatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

		// KST 기준 권장 (서버 TZ가 다를 수 있으므로)
		ZoneId zone = ZoneId.of("Asia/Seoul");
		LocalDateTime now = LocalDateTime.now(zone);

		// 금일 방문 안내(R/N)는 예약 시각이 현재 시각보다 이전(datetime 비교)이면 발송을 걸지 않는다.
		// 날짜만 비교하지 않으며, 00:00을 날짜 전용 특수 케이스로 두지 않는다.
		// 과거로 수정된 경우 호출부에서 기존 R/N을 취소한 뒤 이 메서드가 신규 등록만 생략한다.
		if (time.isBefore(now)) {
			log.info(
					"[SMS] skip 금일 방문 안내(R/N): reserveAt is before now type={} reserveId={} reserveAt={} now={}",
					smsType, reserveId, time, now);
			return;
		}

		LocalDateTime nowPlus24h = now.plusHours(24);

		String senddate;

		if (!time.isBefore(now) && time.isBefore(nowPlus24h)) {
			// 예약 시간이 지금~24시간 이내면 즉시 전송
			senddate = null;
		} else {
			// 방문 24시간 전으로 예약
			LocalDateTime sendAt = time.minusHours(24);

			// Aligo 예약은 현재+10분 이후만 허용 — sendAt이 그보다 앞이면 즉시 전송
			if (sendAt.isBefore(now.plusMinutes(10))) {
				senddate = null;
			} else {
				senddate = sendAt.format(senddateFormatter); // yyyyMMddHHmmss (Aligo senddate)
			}
		}
		// 문자 예약 시간 지정 종료

		if (!isSkipSend) {
			defaultSendSmsByMenus(customerId, franchiseId, reserveId, time, smsType, senddate,
					purposeText);
		}
	}

	/**
	 * 예약(착용) 건이 방문확인 상태가 되었거나, 착용 방문상담 건이 발생했을 때 문자(SMS) 예약 <p/>건 발생 24시간 후에 문자 전송 D=상담, D2=예약
	 */
	public void sendSmsByConsultation(Long customerId, Long franchiseId,
			Long refId, String smsType, LocalDateTime time, Boolean isSkipSend) {
		// 문자 예약 시간 지정
		DateTimeFormatter senddateFormatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

		LocalDateTime reserveAtPlus24h = time.plusHours(24);

		// 상담 24시간 후 문자 전송
		String senddate = reserveAtPlus24h.format(senddateFormatter); // Aligo senddate
		// 문자 예약 시간 지정 종료

		if (!isSkipSend) {
			defaultSendSmsByMenus(customerId, franchiseId, refId, time, smsType, senddate);
		}
	}

	/**
	 * 판매 결제 완료 시 30개월 동안 6개월 마다 점검 문자 전송
	 */
	public void sendSmsBySale(Long customerId, Long franchiseId, Long saleId,
			String saleDate, Boolean isSkipSend) {
		sendSmsBySale(customerId, franchiseId, saleId, saleDate, isSkipSend, "C");
	}

	/**
	 * 판매/체험 결제 완료 시 30개월 동안 6개월 마다 점검 문자 전송
	 */
	public void sendSmsBySale(Long customerId, Long franchiseId, Long saleId,
			String saleDate, Boolean isSkipSend, String smsType) {
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
		DateTimeFormatter senddateFormatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

		LocalDateTime reserveAt = LocalDateTime.parse(saleDate, formatter);
		LocalDateTime now = LocalDateTime.now(ZoneId.of("Asia/Seoul"));
		LocalDateTime aligoMinSendAt = now.plusMinutes(10);

		// 판매 결제 완료 시 30개월 동안 6개월 마다 점검 문자 전송
		for (int i = 6; i <= 30; i += 6) {
			// 문자 예약 시간 지정
			LocalDateTime addedReserveAt = reserveAt.plusMonths(i);

			if (!addedReserveAt.isAfter(now) || addedReserveAt.isBefore(aligoMinSendAt)) {
				log.warn("[SMS] 과거 또는 임박 예약일로 점검 문자 스킵. type={} saleId={} sendAt={}",
						smsType, saleId, addedReserveAt);
				continue;
			}

			String senddate = addedReserveAt.format(senddateFormatter); // Aligo senddate
			// 문자 예약 시간 지정 종료

			if (!isSkipSend) {
				defaultSendSmsByMenus(customerId, franchiseId, saleId, addedReserveAt, smsType, senddate);
			}
		}
	}

	/**
	 * 판매 결제 완료 시 상품 별로 보증 만료일 2달 전에 보증 만료 문자 전송 <p/> 보증개월이 3개월 이상일때만 문자 전송
	 */
	public void sendSmsBySaleWarranty(Long customerId, Long franchiseId, Long saleId,
			String saleDate, Integer warrantyPeriod, Boolean isSkipSend, String serialNo) {
		sendSmsBySaleWarranty(customerId, franchiseId, saleId, saleDate, warrantyPeriod, isSkipSend,
				serialNo, "W");
	}

	/**
	 * 판매/체험 결제 완료 시 상품 별로 보증 만료일 2달 전에 보증 만료 문자 전송 <p/> 보증개월이 3개월 이상일때만 문자 전송
	 */
	public void sendSmsBySaleWarranty(Long customerId, Long franchiseId, Long saleId,
			String saleDate, Integer warrantyPeriod, Boolean isSkipSend, String serialNo, String smsType) {
		// 문자 예약 시간 지정
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
		DateTimeFormatter senddateFormatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

		LocalDateTime reserveAt = LocalDateTime.parse(saleDate, formatter)
				.plusMonths(warrantyPeriod - 2);

		String senddate = reserveAt.format(senddateFormatter); // Aligo senddate
		// 문자 예약 시간 지정 종료

		if (!isSkipSend && warrantyPeriod >= 3) {
			defaultSendSmsByMenus(customerId, franchiseId, saleId, reserveAt, smsType, senddate,
					serialNo);
		}
	}

	/**
	 * 생일 문자: 당일 11:00 예약
	 */
	public void sendSmsByBirthday(Long customerId, Long franchiseId, Boolean isSkipSend) {
		// 문자 예약 시간 지정
		DateTimeFormatter senddateFormatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

		// KST 기준 권장 (서버 TZ가 다를 수 있으므로)
		ZoneId zone = ZoneId.of("Asia/Seoul");
		LocalDate today = LocalDate.now(zone);
		LocalDateTime sendAt = LocalDateTime.of(today, LocalTime.of(11, 00));

		String senddate = sendAt.format(senddateFormatter); // Aligo senddate

		if (!isSkipSend) {
			defaultSendSmsByMenus(customerId, franchiseId, customerId, sendAt, "B", senddate);
		}
	}

	/**
	 * 만족도 조사(S): 직영·착용 예약 방문확인 후, 예약일 다음날 11:00(지연 시 익일 11:00) 일괄 발송.
	 * 이미 활성 예약이 있거나 발송(또는 발송 시각 경과) 이력이 있으면 재등록하지 않는다.
	 */
	public void sendSmsBySatisfaction(Long customerId, Long franchiseId, Long reserveId,
			LocalDateTime reserveAt, Boolean isSkipSend) {
		if (Boolean.TRUE.equals(isSkipSend)) {
			log.warn("[SMS] S skip: isSkipSend reserveId={} franchiseId={}", reserveId, franchiseId);
			return;
		}
		if (reserveAt == null) {
			log.warn("[SMS] S skip: reserveAt null reserveId={} franchiseId={}", reserveId, franchiseId);
			return;
		}
		if (smsUtil.getSmsReserveMessageMsgIdOne("S", reserveId) != null) {
			log.warn("[SMS] S skip: active msg already exists reserveId={}", reserveId);
			return;
		}
		if (smsUtil.existsSmsAlreadyDispatchedOrPast("S", reserveId)) {
			log.warn("[SMS] S skip: already dispatched/past reserveId={}", reserveId);
			return;
		}

		ZoneId zone = ZoneId.of("Asia/Seoul");
		LocalDateTime sendAt = resolveSatisfactionSendAt(zone, reserveAt);
		log.info("[SMS] S schedule sendAt={} reserveAt={} reserveId={} franchiseId={}",
				sendAt, reserveAt, reserveId, franchiseId);
		DateTimeFormatter senddateFormatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");
		defaultSendSmsByMenus(customerId, franchiseId, reserveId, reserveAt, "S",
				sendAt.format(senddateFormatter));
	}

	/**
	 * T 기간 만료 안내(E): 대여(체험) 종료일 3일 전 · 등록 시:분에 발송.
	 * 3일 여유가 없거나 발송 시각이 이미 지났으면 Aligo 여유를 두고 now+15분 예약.
	 *
	 * @param experienceEndAt 체험 종료일
	 * @param registeredAt    T카드 등록 시각(시:분 기준, null이면 현재 시각)
	 * @param endDateLabel    문구 치환용 종료일 문자열(%T카드 종료일%)
	 */
	public void sendSmsByExperienceExpiry(Long customerId, Long franchiseId, Long experienceId,
			LocalDate experienceEndAt, LocalDateTime registeredAt, String endDateLabel,
			Boolean isSkipSend) {
		if (Boolean.TRUE.equals(isSkipSend) || experienceEndAt == null) {
			return;
		}
		if (smsUtil.getSmsReserveMessageMsgIdOne("E", experienceId) != null) {
			return;
		}
		if (smsUtil.existsSmsAlreadyDispatchedOrPast("E", experienceId)) {
			return;
		}

		ZoneId zone = ZoneId.of("Asia/Seoul");
		LocalDateTime sendAt = resolveExperienceExpirySendAt(zone, experienceEndAt, registeredAt);
		log.info("[SMS] E schedule sendAt={} endAt={} registeredAt={} experienceId={}",
				sendAt, experienceEndAt, registeredAt, experienceId);

		DateTimeFormatter senddateFormatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");
		String label = (endDateLabel != null && !endDateLabel.isBlank())
				? endDateLabel
				: experienceEndAt.format(DateTimeFormatter.ofPattern("yyyy년 MM월 dd일"));
		// 목록 발송예정일시 = Aligo senddate(sendAt). 기준일시는 insert 시각.
		defaultSendSmsByMenus(customerId, franchiseId, experienceId, sendAt, "E",
				sendAt.format(senddateFormatter), label);
	}

	/**
	 * 종료일−3일 + 등록 시:분. 이미 지났거나 Aligo 최소 여유(15분)보다 임박하면 now+15분.
	 */
	private static LocalDateTime resolveExperienceExpirySendAt(ZoneId zone, LocalDate experienceEndAt,
			LocalDateTime registeredAt) {
		LocalDateTime now = LocalDateTime.now(zone);
		LocalTime sendTime = (registeredAt != null ? registeredAt : now)
				.toLocalTime()
				.withSecond(0)
				.withNano(0);
		LocalDateTime idealSendAt = LocalDateTime.of(experienceEndAt.minusDays(3), sendTime);
		LocalDateTime aligoSafeMin = now.plusMinutes(15).withSecond(0).withNano(0);
		// 종료까지 3일 미만이거나, 3일 전 시각이 이미 지남/임박 → 15분 후 발송
		if (!idealSendAt.isAfter(aligoSafeMin)) {
			return aligoSafeMin;
		}
		return idealSendAt;
	}

	/** 예약일 다음날 11:00, 지연 시 익일 11:00 */
	private static LocalDateTime resolveSatisfactionSendAt(ZoneId zone, LocalDateTime reserveAt) {
		LocalDateTime now = LocalDateTime.now(zone);
		LocalDateTime idealSendAt = LocalDateTime.of(reserveAt.toLocalDate().plusDays(1),
				LocalTime.of(11, 0));
		return now.isBefore(idealSendAt)
				? idealSendAt
				: LocalDateTime.of(now.toLocalDate().plusDays(1), LocalTime.of(11, 0));
	}

	/**
	 * 메뉴별 기본 SMS 발송 (예약/상담/판매/체험/생일 등 자동발송 공통 경로).
	 * <p/>Aligo "받는이가 설정되지 못하였습니다."는 soft-fail: 예외 throw 없이 return 하고,
	 * HTTP 요청이 있으면 RequestContext에 사용자 친화 안내를 담는다 (배치·스케줄은 조용히 스킵 + 로그).
	 * <p/>수동 {@code POST /api/sms/send} 와는 별개 — 메뉴 soft-fail은 이 메서드 경유 발송에만 적용.
	 *
	 * @param additionalText - 예약(N,R): %예약목적% / 보증만료(W,W2): %시리얼번호% 대체
	 * @param reserveAt - 예약일시(예정일시) 텍스트 치환용 및 현재 문자가 발생하는 원본 건(예약, 상담 등)이 잡힌 시간을 의미
	 * @param senddate - 실제 전송될 시간(문자 예약일시)
	 */
	private void defaultSendSmsByMenus(Long customerId, Long franchiseId, Long refId,
			LocalDateTime reserveAt, String smsType, String senddate,
			String... additionalText) {
		// 발송할 고객 정보 가져오기
		CustomerRes customer = customerService.getCustomerDetail(customerId);

		// 가맹점 정보 (카톡 분기 & msg 치환에서 공동 사용)
		Franchise franchise = franchiseMapper.getFranchiseDetail(Math.toIntExact(franchiseId));

		// ===== 카카오 알림톡 / 브랜드 메시지 우선 시도 =====
		// B(생일)는 브랜드 메시지 매칭 → brand_send_yn='Y'일 때 브랜드 시도.
		// 그 외 smsType은 카카오 알림톡 매칭 → kakao_send_yn='Y'일 때 알림톡 시도.
		// 성공 시 sms 테이블에 채널 'K'(알림톡) 또는 'B'(브랜드)로 저장 후 종료.
		// 실패(API 오류 code 또는 HandleSmsException) 시 아래 SMS 경로로 fallback.
		if ("B".equals(smsType)) {
			SmsFranchiseBrandTemplate brandMatch = brandMessageMapper.getMatch(franchiseId, "B");
			if (brandMatch != null
					&& brandMatch.getTemplateCode() != null
					&& "Y".equals(brandMatch.getBrandSendYn())) {
				if (trySendBrandMessage(brandMatch.getTemplateCode(), customerId, franchiseId, refId,
						senddate, customer, franchise)) {
					return;
				}
			}
		} else {
			SmsFranchiseKakaoTemplate kakaoMatch = kakaoMessageMapper.getMatch(franchiseId, smsType);
			if (kakaoMatch != null
					&& kakaoMatch.getTemplateCode() != null
					&& "Y".equals(kakaoMatch.getKakaoSendYn())) {
				if (trySendKakaoMessage(smsType, customerId, franchiseId, refId, senddate,
						reserveAt, additionalText)) {
					return;
				}
			}
		}
		// ===== 카톡/브랜드 시도 종료 (미충족 또는 실패 시 아래 SMS fallback 진행) =====

		// 체험 전용 타입(C2/W2)은 sms 행에만 저장하고, 가맹점 예약문구는 판매와 동일한 C/W 템플릿을 재사용한다.
		String franchiseTemplateType = resolveFranchiseTemplateSmsType(smsType);

		// 자동발송 활성화 안되어 있으면 즉시 메소드 종료
		Boolean isEnable = smsScheduledMapper.getSmsIsEnable(franchiseId.intValue(), franchiseTemplateType);
		if(Objects.isNull(isEnable) || !isEnable) {
			return;
		}

		// 설정된 예약 문구 가져오기
		GetSmsScheduledFormRes getSmsScheduledFormRes = getSmsScheduledForm(
				GetSmsScheduledFormReq.builder()
						.franchiseId(franchiseId.intValue())
						.type(franchiseTemplateType)
						.build());

		// 예약 문구 없으면 설정 후 발송 가능
		if (getSmsScheduledFormRes == null || getSmsScheduledFormRes.getContent() == null) {
			throw new CommonException(ExceptionCode.SMS_REQUIRED_SCHEDULED_FORM);
		}

		// 예약 문구 발송 여부 활성화 되어 있는 경우에만 발송
		if (!Boolean.TRUE.equals(getSmsScheduledFormRes.getIsEnable())) {
			log.warn("[SMS] skip send: autosend disabled type={} franchiseId={}",
					smsType, franchiseId);
			return;
		}

		SmsSendReq smsSendReq = new SmsSendReq();

			// 전화번호 없을 경우 발송 불가능
			if (customer.getCustomerPhoneNumberList() == null || customer.getCustomerPhoneNumberList()
					.isEmpty()) {
				throw new CommonException(ExceptionCode.SMS_NO_PHONE_NUMBER);
			}

			// ===== 타겟 전화번호 생성 =====
			String defaultPhoneNo = customer.getCustomerPhoneNumberList().stream()
					.filter(CustomerPhoneNumber::getDefaultFlag)
					.map(CustomerPhoneNumber::getNumber)
					.findFirst()
					.orElse(customer.getCustomerPhoneNumberList().get(0).getNumber());

			log.info("[SMS] send type={} franchiseId={} customerId={} receiver={}",
					smsType, franchiseId, customerId, defaultPhoneNo);

			// 문자 전송 시 수신자명은 항상 name 사용 (alias는 UI 표시 전용)
			smsSendReq.setDestination(defaultPhoneNo + "|" + customer.getCustomerInfo().getName());
			// ===== 타겟 전화번호 생성 종료 =====

			// ===== 수신자 =====
			List<String> receiverList = new ArrayList<>();
			receiverList.add(defaultPhoneNo);

			smsSendReq.setReceiverList(receiverList);
			// ===== 수신자 생성 종료 =====

			// ===== 고객 목록 생성 =====
			List<String> customerList = new ArrayList<>();
			customerList.add(String.valueOf(customerId));

			smsSendReq.setCustomerList(customerList);
			// ===== 고객 목록 생성 종료 =====

			// ===== title 생성 =====
			String title;

			// 설정된 예약문구의 제목이 비어있거나 null인 경우 getDefaultSendSmsByMenusDefaultTitle로 기본 제목 세팅
			switch (getSmsScheduledFormRes.getTitle()) {
				case String s when s.trim().isEmpty() ->
						title = getDefaultSendSmsByMenusDefaultTitle(smsType);
				case null -> title = getDefaultSendSmsByMenusDefaultTitle(smsType);
				default -> title = getSmsScheduledFormRes.getTitle();
			}

			smsSendReq.setTitle(title);
			// ===== title 생성 종료 =====

			// ===== msg 생성 =====

			String msg;

			// 가맹점 정보는 위(franchise)에서 이미 조회함 — msg 치환에 재사용
			String str = franchise.getFranchiseTel();
			List<String> franchiseNumberList = Objects.isNull(str) ? new ArrayList<>() :
					Arrays.asList(str.split("\\|"));
			String franchiseNumber =
					franchiseNumberList.isEmpty() ? "" :
							franchiseNumberList.get(franchiseNumberList.size() - 1);

			String centerName = franchise.getCenterName();
			String franchiseAddress1 = franchise.getAddress1();
			String franchiseAddress2 = franchise.getAddress2();

			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MM월 dd일 a hh시 mm분", Locale.KOREAN);
			String formattedReserveAt = reserveAt.format(formatter);

			// 기본 문구
			msg = getSmsScheduledFormRes.getContent();

			// === 템플릿 치환 매핑 ===
			Map<String, String> replacements = new HashMap<>();

			// varargs null 안전성을 확보해 템플릿 치환 시 NPE 가능성을 제거한다.
			String[] safeAdditionalText = additionalText == null ? new String[0] : additionalText;
			boolean hasAdditionalText =
					safeAdditionalText.length > 0 &&
							safeAdditionalText[0] != null &&
							!safeAdditionalText[0].isBlank();

			String addTxt = hasAdditionalText ? safeAdditionalText[0] : "-";

			switch (smsType) {
				case "N", "R":
					replacements.put("%예약목적%", addTxt);
					break;
				case "W", "W2":
					replacements.put("%시리얼번호%", addTxt);
					break;
				case "E":
					// T 만료: additionalText = 종료일 표시 문자열
					replacements.put("%T카드 종료일%", addTxt);
					break;
			}
			replacements.put("%예정일시%", "E".equals(smsType) ? addTxt : formattedReserveAt);
			replacements.put("%센터명%", centerName != null ? centerName : "");
			String formattedCenterTel =
					franchiseNumber != null ? formatPhoneNumber(franchiseNumber) : "";
			replacements.put("%센터번호%", formattedCenterTel);
			replacements.put("%센터 전화번호%", formattedCenterTel);

			String address = "-";

			if (franchiseAddress1 != null && !franchiseAddress1.isEmpty()) {
				address = franchiseAddress1;

				if (franchiseAddress2 != null && !franchiseAddress2.isEmpty()) {
					address += (" " + franchiseAddress2);
				}
			}
			replacements.put("%센터주소%", address);

			// === 실제 텍스트 치환 ===
			for (Map.Entry<String, String> entry : replacements.entrySet()) {
				msg = msg.replace(entry.getKey(), entry.getValue());
			}

			smsSendReq.setMsg(msg);
			// ===== msg 생성 종료 =====

			String senderNumber = smsSenderNumbersMapper.getDefaultNumberByFranchise(franchiseId);
			if (senderNumber == null || senderNumber.isBlank()) {
				log.error("[SMS] no default sender number franchiseId={} type={}", franchiseId, smsType);
				throw new HandleSmsException(ExceptionCode.SMS_ALIGO_API_FAILED,
						"발신번호(기본)가 등록되지 않았습니다. ");
			}
			smsSendReq.setSender(senderNumber);
			smsSendReq.setFranchiseId(franchiseId.intValue());
			// SMS Aligo API는 rdate(8자리) + rtime(4자리) 별도 필드.
			// 카톡과 단일 senddate(14자리)로 통합 보관 → SMS 호출 시 분할.
			String smsRdate = (senddate != null && senddate.length() >= 8) ? senddate.substring(0, 8) : null;
			String smsRtime = (senddate != null && senddate.length() >= 12) ? senddate.substring(8, 12) : null;
			smsSendReq.setRdate(smsRdate);
			smsSendReq.setRtime(smsRtime);

			// 자동/예약 발송: Aligo id/key 없거나 공백이면 업무 성공 유지하며 조용히 종료 (HandleSmsException 없음)
			FranchiseAligoInfo aligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);
			if (SmsUtil.isAligoCredentialInvalid(aligoInfo)) {
				log.warn("[SMS] Aligo 자격증명 미설정으로 예약 발송 skip. type={} franchiseId={} receiver={} senddate={}",
						smsType, franchiseId, defaultPhoneNo, senddate);
				return;
			}

			// DB sms.type 및 Aligo 예약은 원래 도메인 타입(smsType) 유지 (예: 체험 C2/W2)
			var sendRes = smsUtil.sendSmsReserveMessage(smsSendReq, smsType, refId);
			int code;
			try {
				code = Integer.parseInt(sendRes.getResultCode());
			} catch (Exception e) {
				code = -1;
			}
			if (code <= 0) {
				// 성공(code>0)일 때만 sms 테이블 insert → 실패를 삼키면 방문확인만 되고 예약 문자는 안 남음
				String aligoMessage = sendRes.getMessage() != null ? sendRes.getMessage() : "";
				log.error("[SMS] Aligo failed type={} code={} message={} franchiseId={} receiver={} senddate={}",
						smsType, sendRes.getResultCode(), aligoMessage, franchiseId, defaultPhoneNo, senddate);

				// 메뉴 자동발송 공통 soft-fail: 수신번호 오류여도 업무(예약/상담/판매/체험 등)는 성공 유지
				if (smsSendReq.getReceiver() != null
						&& !smsSendReq.getReceiver().isEmpty()
						&& "받는이가 설정되지 못하였습니다.".equals(aligoMessage)) {
					log.warn("[SMS] soft-fail invalid receiver type={} franchiseId={} receiver={} refId={}",
							smsType, franchiseId, defaultPhoneNo, refId);
					// HTTP 요청이 있을 때만 성공 응답용 안내 보관 (배치 생일 등은 attrs null → no-op)
					RequestContext.set("extraMsg",
							"단, 등록된 전화번호가 유효하지 않아 문자 예약/전송에 실패하였습니다.");
					return;
				}

				throw new HandleSmsException(ExceptionCode.SMS_ALIGO_API_FAILED,
						"[Aligo] " + aligoMessage + " ");
			}
	}

	/**
	 * sms_franchise_templates 조회용 타입. 체험 C2/W2는 C/W 문구·활성화 설정을 그대로 따른다.
	 */
	private static String resolveFranchiseTemplateSmsType(String smsType) {
		return switch (smsType) {
			case "C2" -> "C";
			case "W2" -> "W";
			case "D2" -> "D";
			default -> smsType;
		};
	}

	/**
	 * sms 테이블 reserve_at(발송 예정일시) 컬럼용 LocalDateTime 결정.
	 * senddate(yyyyMMddHHmmss)가 있으면 파싱, 없으면 즉시 발송으로 간주해 현재 시간(Asia/Seoul) 반환.
	 * reserveAt(원본 비즈니스 이벤트 시간)과 senddate(실제 발송 시간)는 의미가 다르므로 혼동 주의.
	 */
	private LocalDateTime resolveReserveAtFromSenddate(String senddate) {
		if (senddate == null || senddate.isBlank()) {
			return LocalDateTime.now(ZoneId.of("Asia/Seoul"));
		}
		return LocalDateTime.parse(senddate, DateTimeFormatter.ofPattern("yyyyMMddHHmmss"));
	}

	/**
	 * 카카오 알림톡 전송 시도. 성공 시 true 반환.
	 * 예약 발송(senddate 존재)인 경우에만 sms 테이블에 채널 'K'로 이력 저장 (발송 전 취소 추적용).
	 * 즉시 발송(senddate null/blank)은 이미 전달되어 취소 대상이 아니므로 저장하지 않음.
	 * 실패(API 오류 code != 0 또는 HandleSmsException) 시 WARN 로깅 후 false 반환 → caller가 SMS fallback.
	 */
	private boolean trySendKakaoMessage(String smsType, Long customerId, Long franchiseId, Long refId,
			String senddate, LocalDateTime reserveAt, String... additionalText) {
		try {
			Map<String, String> placeholders = buildKakaoPlaceholders(
					smsType, reserveAt, additionalText);
			SendKakaoMessageRequest kakaoReq = SendKakaoMessageRequest.builder()
					.customerId(customerId)
					.sendFranchiseId(franchiseId)
					.smsType(smsType)
					.additionalPlaceholders(placeholders)
					.senddate(senddate)
					.build();
			KakaoMessageSendResponse kakaoRes = kakaoMessageService.sendMessage(kakaoReq);
			if (kakaoRes.getCode() != null && kakaoRes.getCode() == 0) {
				// 즉시 발송(senddate null/blank)은 sms 테이블에 저장하지 않음.
				// 예약 발송만 발송 전 취소 대상이라 추적 row가 필요함.
				if (senddate != null && !senddate.isBlank()) {
					// sms.reserve_at는 "발송 예정일시" → senddate(실제 발송 시간) 기준.
					// reserveAt는 buildKakaoPlaceholders에서 #{예정일시} 치환용 (고객에게 표시되는 예약 시간).
					LocalDateTime at = resolveReserveAtFromSenddate(senddate);
					smsMapper.insertSmsWithChannel(
							franchiseId.intValue(),
							kakaoRes.getInfo().getMid(),
							String.valueOf(customerId),
							at,
							smsType,
							refId,
							"K");
				}
				log.info("[SMS] Kakao sent successfully, skip SMS. type={} franchiseId={} mid={}",
						smsType, franchiseId, kakaoRes.getInfo().getMid());
				return true;
			}
			log.warn("[SMS] Kakao API returned failure, falling back to SMS. type={} code={} message={}",
					smsType, kakaoRes.getCode(), kakaoRes.getMessage());
			return false;
		} catch (HandleSmsException e) {
			log.warn("[SMS] Kakao HandleSmsException, falling back to SMS. type={} code={} msg={}",
					smsType, e.getCode(), e.getMessage());
			return false;
		}
	}

	/**
	 * 브랜드 메시지 전송 시도. 성공 시 true 반환.
	 * 예약 발송(senddate 존재)인 경우에만 sms 테이블에 채널 'B'로 이력 저장 (발송 전 취소 추적용).
	 * 즉시 발송(senddate null/blank)은 이미 전달되어 취소 대상이 아니므로 저장하지 않음.
	 * 실패(API 오류 code != 1 또는 HandleSmsException) 시 WARN 로깅 후 false 반환 → caller가 SMS fallback.
	 * 생일(B) 자동발송에서만 호출. kakaoTarget='M' (채널 친구 여부 무관 생일 축하 발송).
	 */
	private boolean trySendBrandMessage(String templateCode, Long customerId, Long franchiseId, Long refId,
			String senddate, CustomerRes customer, Franchise franchise) {
		try {
			Map<String, String> receiverMessageMap = brandMessageService.buildReceiverMessageMap(
					templateCode, customer, franchise);
			SendBrandMessageRequest brandReq = SendBrandMessageRequest.builder()
					.templateCode(templateCode)
					.customerId(customerId)
					.sendFranchiseId(franchiseId)
					.kakaoTarget("M")  // 마수동 유저 전체 — 채널 친구 여부 무관 생일 축하
					.receiverMessageMap(receiverMessageMap)
					.senddate(senddate)
					.build();
			BrandMessageSendResponse brandRes = brandMessageService.sendMessage(brandReq);
			if (brandRes.getCode() != null && brandRes.getCode() == 1) {
				// 즉시 발송(senddate null/blank)은 sms 테이블에 저장하지 않음. trySendKakaoMessage와 동일.
				if (senddate != null && !senddate.isBlank()) {
					// sms.reserve_at는 "발송 예정일시" → senddate(실제 발송 시간) 기준. trySendKakaoMessage와 동일.
					LocalDateTime at = resolveReserveAtFromSenddate(senddate);
					smsMapper.insertSmsWithChannel(
							franchiseId.intValue(),
							brandRes.getInfo().getMid(),
							String.valueOf(customerId),
							at,
							"B",
							refId,
							"B");
				}
				log.info("[SMS] Brand sent successfully, skip SMS. type=B franchiseId={} mid={}",
						franchiseId, brandRes.getInfo().getMid());
				return true;
			}
			log.warn("[SMS] Brand API returned failure, falling back to SMS. code={} message={}",
					brandRes.getCode(), brandRes.getMessage());
			return false;
		} catch (HandleSmsException e) {
			log.warn("[SMS] Brand HandleSmsException, falling back to SMS. code={} msg={}",
					e.getCode(), e.getMessage());
			return false;
		}
	}

	/**
	 * 카톡 템플릿 #{...} placeholder 치환용 Map 빌드 (event-specific 값만).
	 * customerName, franchiseName, phoneNumber, centerPhoneNumber, centerAddress는
	 * KakaoMessageService.sendMessage 내에서 buildBaseSemanticValues가 자동 채우므로 제외.
	 */
	private Map<String, String> buildKakaoPlaceholders(String smsType,
			LocalDateTime reserveAt, String... additionalText) {
		Map<String, String> placeholders = new HashMap<>();

		// varargs 안전 처리
		String[] safe = additionalText == null ? new String[0] : additionalText;
		boolean hasAdditional = safe.length > 0 && Objects.nonNull(safe[0]) && !safe[0].isBlank();
		String addTxt = hasAdditional ? safe[0] : "-";

		// 예정일시: E는 종료일 문자열(addTxt), 나머지는 reserveAt 포맷
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MM월 dd일 a hh시 mm분", Locale.KOREAN);
		placeholders.put("reserveDateTime", "E".equals(smsType) ? addTxt : reserveAt.format(formatter));

		// smsType별 추가 placeholder
		switch (smsType) {
			case "N", "R" -> placeholders.put("reservationPurpose", addTxt);
			case "W", "W2" -> placeholders.put("serialNumber", addTxt);
			case "E" -> placeholders.put("tcardExpiryDate", addTxt);
			default -> {
			}
		}
		return placeholders;
	}

	private String getDefaultSendSmsByMenusDefaultTitle(String smsType) {
		return switch (smsType) {
			case "R" -> "하나히어링 예약 안내";
			case "D", "D2" -> "하나히어링 상담 완료";
			case "C", "C2" -> "보청기 점검 안내";
			case "W", "W2" -> "보청기 보증 만료 안내";
			case "N" -> "신규 상담 예약 안내";
			case "B" -> "생일 축하드립니다.";
			case "S" -> "만족도 조사";
			case "E" -> "T 기간 만료 안내";
			default -> throw new IllegalStateException("Unexpected value: " + smsType);
		};
	}
}
