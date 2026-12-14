package com.hanahearing_mobile.point.repository;

import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.point.domain.PointBalance;
import com.hanahearing_mobile.point.domain.PointHistory;
import com.hanahearing_mobile.point.mapper.PointMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

/** 포인트 잔액·이력 MyBatis 영속성 — Mapper 호출·DB 오류 처리 */
@Repository
@RequiredArgsConstructor
public class PointBalanceRepository {

	private final PointMapper pointMapper;

	/** 읽기 전용 조회 — mo_point_balance, 행 없으면 0 */
	public long findEffectiveBalance(Long appCodeId) {
		PointBalance balance = pointMapper.selectBalanceByAppCodeId(appCodeId);
		return balance != null ? balance.effectiveBalance() : 0L;
	}

	/** FOR UPDATE 잠금 — 행 없으면 code 포함 0원 INSERT(UK 충돌 무시) 후 재잠금 */
	public PointBalance lockOrCreate(Long appCodeId, String code) {
		PointBalance balance = pointMapper.selectBalanceForUpdate(appCodeId);
		if (balance != null) {
			return balance;
		}

		PointBalance initial = PointBalance.builder()
				.appCodeId(appCodeId)
				.code(code)
				.balance(0L)
				.build();
		pointMapper.insertBalance(initial);

		PointBalance locked = pointMapper.selectBalanceForUpdate(appCodeId);
		if (locked == null) {
			throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
		}
		return locked;
	}

	/** 잔액 UPDATE + 이력 INSERT — 호출 측 @Transactional 필수 */
	public void save(PointBalance balance, PointHistory history) {
		if (pointMapper.updateBalance(balance.getAppCodeId(), balance.getBalance()) != 1) {
			throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
		}
		if (pointMapper.insertHistory(history) != 1) {
			throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
		}
	}
}
