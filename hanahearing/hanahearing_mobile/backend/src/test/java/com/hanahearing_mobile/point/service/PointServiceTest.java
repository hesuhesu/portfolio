package com.hanahearing_mobile.point.service;



import static org.assertj.core.api.Assertions.assertThat;

import static org.mockito.ArgumentMatchers.any;

import static org.mockito.ArgumentMatchers.eq;

import static org.mockito.Mockito.never;

import static org.mockito.Mockito.verify;

import static org.mockito.Mockito.when;

import static org.junit.jupiter.api.Assertions.assertThrows;



import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;

import com.hanahearing_mobile.common.exception.failure.FieldViolation;

import com.hanahearing_mobile.common.exception.failure.ViolationReason;

import com.hanahearing_mobile.point.domain.PointBalance;

import com.hanahearing_mobile.point.domain.PointHistory;

import com.hanahearing_mobile.point.event.PointEarnCommand;

import com.hanahearing_mobile.point.event.PointUseCommand;

import com.hanahearing_mobile.point.exception.PointExceptionCode;

import com.hanahearing_mobile.point.repository.PointBalanceRepository;

import org.junit.jupiter.api.Test;

import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.ArgumentCaptor;

import org.mockito.InjectMocks;

import org.mockito.Mock;

import org.mockito.junit.jupiter.MockitoExtension;



@ExtendWith(MockitoExtension.class)

class PointServiceTest {



	private static final Long APP_CODE_ID = 1L;
	private static final String APP_CODE = "APP01";



	@Mock
	private PointBalanceRepository pointBalanceRepository;

	@Mock
	private MoAppCodeAuthMapper moAppCodeAuthMapper;

	@InjectMocks
	private PointService pointService;



	@Test

	void getMyPoint_existingBalance_returnsBalance() {

		when(pointBalanceRepository.findEffectiveBalance(APP_CODE_ID)).thenReturn(1200L);



		var response = pointService.getMyPoint(APP_CODE_ID);



		assertThat(response.getBalance()).isEqualTo(1200L);

	}



	@Test

	void earn_nonPositiveAmount_throwsInvalidFormat() {

		var command = new PointEarnCommand(APP_CODE_ID, 0, "EMA_COMPLETE", "detail");



		CommonException ex = assertThrows(CommonException.class, () -> pointService.earn(command));



		assertThat(ex.getCode()).isEqualTo(PointExceptionCode.INVALID_AMOUNT.getCode());

		FieldViolation violation = (FieldViolation) ex.getResult();

		assertThat(violation.reason()).isEqualTo(ViolationReason.INVALID_FORMAT);

		verify(pointBalanceRepository, never()).lockOrCreate(any(), any());

	}



	@Test

	void earn_success_locksAndSaves() {

		var command = new PointEarnCommand(APP_CODE_ID, 100, "EMA_COMPLETE", "emaId=1");

		PointBalance balance =

				PointBalance.builder().appCodeId(APP_CODE_ID).balance(500L).build();

		when(moAppCodeAuthMapper.selectCodeByAppCodeId(APP_CODE_ID)).thenReturn(APP_CODE);
		when(pointBalanceRepository.lockOrCreate(APP_CODE_ID, APP_CODE)).thenReturn(balance);



		pointService.earn(command);



		ArgumentCaptor<PointHistory> historyCaptor = ArgumentCaptor.forClass(PointHistory.class);

		verify(pointBalanceRepository).save(eq(balance), historyCaptor.capture());

		PointHistory history = historyCaptor.getValue();

		assertThat(balance.getBalance()).isEqualTo(600L);

		assertThat(history.getPurpose()).isEqualTo("EARN");

		assertThat(history.getDetail()).isEqualTo("EMA_COMPLETE|emaId=1");

		assertThat(history.getCreatedAt()).isNotNull();

	}



	@Test

	void use_nonPositiveAmount_throwsInvalidFormat() {

		var command = new PointUseCommand(APP_CODE_ID, -1, "GIFT_REDEEM", "d", null);



		CommonException ex = assertThrows(CommonException.class, () -> pointService.use(command));



		assertThat(ex.getCode()).isEqualTo(PointExceptionCode.INVALID_AMOUNT.getCode());

		FieldViolation violation = (FieldViolation) ex.getResult();

		assertThat(violation.reason()).isEqualTo(ViolationReason.INVALID_FORMAT);

		verify(pointBalanceRepository, never()).save(any(), any());

	}



	@Test

	void use_insufficientBalance_throwsWithoutSave() {

		var command = new PointUseCommand(APP_CODE_ID, 200, "GIFT_REDEEM", "d", null);

		PointBalance balance =

				PointBalance.builder().appCodeId(APP_CODE_ID).balance(100L).build();

		when(moAppCodeAuthMapper.selectCodeByAppCodeId(APP_CODE_ID)).thenReturn(APP_CODE);
		when(pointBalanceRepository.lockOrCreate(APP_CODE_ID, APP_CODE)).thenReturn(balance);



		CommonException ex = assertThrows(CommonException.class, () -> pointService.use(command));



		assertThat(ex.getCode()).isEqualTo(PointExceptionCode.INSUFFICIENT_BALANCE.getCode());

		FieldViolation violation = (FieldViolation) ex.getResult();

		assertThat(violation.reason()).isEqualTo(ViolationReason.INSUFFICIENT_BALANCE);

		verify(pointBalanceRepository, never()).save(any(), any());

	}



	@Test

	void use_success_redeemsWithGiftCouponId() {

		var command = new PointUseCommand(APP_CODE_ID, 100, "GIFT_REDEEM", "gift", 77L);

		PointBalance balance =

				PointBalance.builder().appCodeId(APP_CODE_ID).balance(500L).build();

		when(moAppCodeAuthMapper.selectCodeByAppCodeId(APP_CODE_ID)).thenReturn(APP_CODE);
		when(pointBalanceRepository.lockOrCreate(APP_CODE_ID, APP_CODE)).thenReturn(balance);



		pointService.use(command);



		ArgumentCaptor<PointHistory> historyCaptor = ArgumentCaptor.forClass(PointHistory.class);

		verify(pointBalanceRepository).save(eq(balance), historyCaptor.capture());

		assertThat(balance.getBalance()).isEqualTo(400L);

		assertThat(historyCaptor.getValue().getGiftCouponId()).isEqualTo(77L);

	}

}


