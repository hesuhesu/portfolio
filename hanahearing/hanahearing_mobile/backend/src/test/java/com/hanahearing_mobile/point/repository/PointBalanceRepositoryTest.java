package com.hanahearing_mobile.point.repository;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.point.domain.PointBalance;
import com.hanahearing_mobile.point.domain.PointHistory;
import com.hanahearing_mobile.point.mapper.PointMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class PointBalanceRepositoryTest {

	private static final Long APP_CODE_ID = 9001L;
	private static final String APP_CODE = "APP01";

	@Mock
	private PointMapper pointMapper;

	@InjectMocks
	private PointBalanceRepository pointBalanceRepository;

	@Test
	void findEffectiveBalance_nullFromMapper_returnsZero() {
		when(pointMapper.selectBalanceByAppCodeId(APP_CODE_ID)).thenReturn(null);

		assertThat(pointBalanceRepository.findEffectiveBalance(APP_CODE_ID)).isZero();
	}

	@Test
	void findEffectiveBalance_existingRow_returnsBalance() {
		when(pointMapper.selectBalanceByAppCodeId(APP_CODE_ID))
				.thenReturn(PointBalance.builder().balance(300L).build());

		assertThat(pointBalanceRepository.findEffectiveBalance(APP_CODE_ID)).isEqualTo(300L);
	}

	@Test
	void lockOrCreate_existingRow_returnsWithoutInsert() {
		PointBalance existing =
				PointBalance.builder().appCodeId(APP_CODE_ID).balance(100L).build();
		when(pointMapper.selectBalanceForUpdate(APP_CODE_ID)).thenReturn(existing);

		PointBalance result = pointBalanceRepository.lockOrCreate(APP_CODE_ID, APP_CODE);

		assertThat(result).isSameAs(existing);
		verify(pointMapper, never()).insertBalance(any());
	}

	@Test
	void lockOrCreate_missingRow_insertsAndRelocks() {
		PointBalance locked =
				PointBalance.builder().appCodeId(APP_CODE_ID).balance(0L).pointBalanceId(1L).build();
		when(pointMapper.selectBalanceForUpdate(APP_CODE_ID)).thenReturn(null, locked);
		when(pointMapper.insertBalance(any())).thenReturn(1);

		PointBalance result = pointBalanceRepository.lockOrCreate(APP_CODE_ID, APP_CODE);

		assertThat(result).isSameAs(locked);
		verify(pointMapper).insertBalance(any(PointBalance.class));
	}

	@Test
	void lockOrCreate_conflictInsert_retriesSelectForUpdate() {
		PointBalance locked =
				PointBalance.builder().appCodeId(APP_CODE_ID).balance(0L).pointBalanceId(2L).build();
		when(pointMapper.selectBalanceForUpdate(APP_CODE_ID)).thenReturn(null, locked);
		when(pointMapper.insertBalance(any())).thenReturn(0);

		PointBalance result = pointBalanceRepository.lockOrCreate(APP_CODE_ID, APP_CODE);

		assertThat(result).isSameAs(locked);
		verify(pointMapper).insertBalance(any(PointBalance.class));
	}

	@Test
	void lockOrCreate_relockAfterInsert_null_throwsInternalError() {
		when(pointMapper.selectBalanceForUpdate(APP_CODE_ID)).thenReturn(null, (PointBalance) null);
		when(pointMapper.insertBalance(any())).thenReturn(1);

		CommonException ex =
				assertThrows(CommonException.class, () -> pointBalanceRepository.lockOrCreate(APP_CODE_ID, APP_CODE));

		assertThat(ex.getCode()).isEqualTo(CommonExceptionCode.INTERNAL_SERVER_ERROR.getCode());
	}

	@Test
	void save_success_updatesThenInsertsHistory() {
		PointBalance balance = PointBalance.builder().appCodeId(APP_CODE_ID).balance(10L).build();
		PointHistory history = PointHistory.forEarn(APP_CODE_ID, 0L, 10L, "EARN", "D");
		when(pointMapper.updateBalance(APP_CODE_ID, 10L)).thenReturn(1);
		when(pointMapper.insertHistory(history)).thenReturn(1);

		pointBalanceRepository.save(balance, history);

		verify(pointMapper).updateBalance(APP_CODE_ID, 10L);
		verify(pointMapper).insertHistory(history);
	}

	@Test
	void save_updateFails_throwsInternalError() {
		PointBalance balance = PointBalance.builder().appCodeId(APP_CODE_ID).balance(10L).build();
		PointHistory history = PointHistory.forEarn(APP_CODE_ID, 0L, 10L, "EARN", "D");
		when(pointMapper.updateBalance(APP_CODE_ID, 10L)).thenReturn(0);

		assertThatThrownBy(() -> pointBalanceRepository.save(balance, history))
				.isInstanceOf(CommonException.class)
				.extracting("code")
				.isEqualTo(CommonExceptionCode.INTERNAL_SERVER_ERROR.getCode());
	}

	@Test
	void save_insertHistoryFails_throwsInternalError() {
		PointBalance balance = PointBalance.builder().appCodeId(APP_CODE_ID).balance(10L).build();
		PointHistory history = PointHistory.forEarn(APP_CODE_ID, 0L, 10L, "EARN", "D");
		when(pointMapper.updateBalance(APP_CODE_ID, 10L)).thenReturn(1);
		when(pointMapper.insertHistory(history)).thenReturn(0);

		assertThatThrownBy(() -> pointBalanceRepository.save(balance, history))
				.isInstanceOf(CommonException.class)
				.extracting("code")
				.isEqualTo(CommonExceptionCode.INTERNAL_SERVER_ERROR.getCode());
	}
}
