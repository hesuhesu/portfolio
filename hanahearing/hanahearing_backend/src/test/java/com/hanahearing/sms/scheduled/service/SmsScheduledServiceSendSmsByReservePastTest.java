package com.hanahearing.sms.scheduled.service;

import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.Franchise;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.common.mapper.SmsMapper;
import com.hanahearing.sms.kakao.alim.KakaoMessageService;
import com.hanahearing.sms.kakao.alim.mapper.KakaoMessageMapper;
import com.hanahearing.sms.kakao.brand.BrandMessageService;
import com.hanahearing.sms.kakao.brand.mapper.BrandMessageMapper;
import com.hanahearing.sms.scheduled.mapper.SmsScheduledMapper;
import com.hanahearing.sms.senderNumbers.mapper.SmsSenderNumbersMapper;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * 금일 방문 안내(R/N)는 예약 시각이 현재보다 이전이면 등록하지 않는다.
 * D2(착용 다음날)는 같은 과거 시각이어도 스킵하지 않는다.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("SmsScheduledService sendSmsByReserve 과거 시각 스킵")
class SmsScheduledServiceSendSmsByReservePastTest {

	private static final ZoneId SEOUL = ZoneId.of("Asia/Seoul");
	private static final Long CUSTOMER_ID = 1L;
	private static final Long FRANCHISE_ID = 1L;
	private static final Long RESERVE_ID = 10L;
	private static final Long PURPOSE_GENERAL = 1L;

	@Mock
	private CustomerService customerService;
	@Mock
	private SmsScheduledMapper smsScheduledMapper;
	@Mock
	private SmsSenderNumbersMapper smsSenderNumbersMapper;
	@Mock
	private FranchiseMapper franchiseMapper;
	@Mock
	private SmsUtil smsUtil;
	@Mock
	private KakaoMessageService kakaoMessageService;
	@Mock
	private KakaoMessageMapper kakaoMessageMapper;
	@Mock
	private BrandMessageService brandMessageService;
	@Mock
	private BrandMessageMapper brandMessageMapper;
	@Mock
	private SmsMapper smsMapper;

	@InjectMocks
	private SmsScheduledService smsScheduledService;

	@Test
	@DisplayName("reserveAt이 현재보다 이전이면 R/N 발송을 등록하지 않는다")
	void sendSmsByReserve_pastDateTime_skipsRn() {
		LocalDateTime past = LocalDateTime.now(SEOUL).minusMinutes(1);

		smsScheduledService.sendSmsByReserve(CUSTOMER_ID, FRANCHISE_ID, RESERVE_ID, past, false,
				false, PURPOSE_GENERAL);

		verify(customerService, never()).getCustomerDetail(anyLong());
	}

	@Test
	@DisplayName("신규상담(N)도 과거 시각이면 발송을 등록하지 않는다")
	void sendSmsByReserve_pastDateTime_skipsNewConsultation() {
		LocalDateTime past = LocalDateTime.now(SEOUL).minusHours(3);

		smsScheduledService.sendSmsByReserve(CUSTOMER_ID, FRANCHISE_ID, RESERVE_ID, past, true,
				false, 2L);

		verify(customerService, never()).getCustomerDetail(anyLong());
	}

	@Test
	@DisplayName("당일 00:00이 현재보다 이전이면 날짜가 같아도 스킵한다(날짜 전용 비교 아님)")
	void sendSmsByReserve_todayMidnightBeforeNow_skips() {
		LocalDateTime now = LocalDateTime.now(SEOUL);
		LocalDateTime todayMidnight = now.toLocalDate().atStartOfDay();
		if (!todayMidnight.isBefore(now)) {
			// 자정 정각에 돌면 스킵 대상이 아니므로 어제 00:00으로 대체한다.
			todayMidnight = todayMidnight.minusDays(1);
		}

		smsScheduledService.sendSmsByReserve(CUSTOMER_ID, FRANCHISE_ID, RESERVE_ID, todayMidnight,
				false, false, PURPOSE_GENERAL);

		verify(customerService, never()).getCustomerDetail(anyLong());
	}

	@Test
	@DisplayName("미래 00:00은 스킵하지 않는다")
	void sendSmsByReserve_tomorrowMidnight_doesNotSkip() {
		stubLookupThenDisableAutosend("R");
		LocalDateTime tomorrowMidnight = LocalDateTime.now(SEOUL).toLocalDate()
				.plusDays(1)
				.atTime(LocalTime.MIDNIGHT);

		smsScheduledService.sendSmsByReserve(CUSTOMER_ID, FRANCHISE_ID, RESERVE_ID,
				tomorrowMidnight, false, false, PURPOSE_GENERAL);

		verify(customerService).getCustomerDetail(CUSTOMER_ID);
	}

	@Test
	@DisplayName("24시간 이내 미래 시각은 기존처럼 발송 경로로 진행한다")
	void sendSmsByReserve_futureWithin24h_doesNotSkip() {
		stubLookupThenDisableAutosend("R");
		LocalDateTime soon = LocalDateTime.now(SEOUL).plusHours(2);

		smsScheduledService.sendSmsByReserve(CUSTOMER_ID, FRANCHISE_ID, RESERVE_ID, soon, false,
				false, PURPOSE_GENERAL);

		verify(customerService).getCustomerDetail(CUSTOMER_ID);
	}

	@Test
	@DisplayName("24시간 이후 미래 시각은 기존처럼 발송 경로로 진행한다")
	void sendSmsByReserve_futureAfter24h_doesNotSkip() {
		stubLookupThenDisableAutosend("R");
		LocalDateTime later = LocalDateTime.now(SEOUL).plusHours(48);

		smsScheduledService.sendSmsByReserve(CUSTOMER_ID, FRANCHISE_ID, RESERVE_ID, later, false,
				false, PURPOSE_GENERAL);

		verify(customerService).getCustomerDetail(CUSTOMER_ID);
	}

	@Test
	@DisplayName("D2는 예약 시각이 과거여도 스킵하지 않는다")
	void sendSmsByConsultation_pastReserveAt_doesNotSkipD2() {
		stubLookupThenDisableAutosend("D2");
		LocalDateTime past = LocalDateTime.now(SEOUL).minusHours(2);

		smsScheduledService.sendSmsByConsultation(CUSTOMER_ID, FRANCHISE_ID, RESERVE_ID, "D2", past,
				false);

		verify(customerService).getCustomerDetail(CUSTOMER_ID);
	}

	/** 발송 직전 고객 조회까지 진행한 뒤 자동발송 OFF로 실제 Aligo 호출은 막는다. */
	private void stubLookupThenDisableAutosend(String smsType) {
		when(customerService.getCustomerDetail(CUSTOMER_ID)).thenReturn(new CustomerRes());
		when(franchiseMapper.getFranchiseDetail(anyInt())).thenReturn(new Franchise());
		when(kakaoMessageMapper.getMatch(anyLong(), eq(smsType))).thenReturn(null);
		String templateType = "D2".equals(smsType) ? "D" : smsType;
		when(smsScheduledMapper.getSmsIsEnable(anyInt(), eq(templateType))).thenReturn(false);
	}
}
