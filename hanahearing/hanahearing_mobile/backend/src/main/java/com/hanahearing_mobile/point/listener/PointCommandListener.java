package com.hanahearing_mobile.point.listener;

import com.hanahearing_mobile.point.event.PointEarnCommand;
import com.hanahearing_mobile.point.event.PointUseCommand;
import com.hanahearing_mobile.point.service.PointService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

/** 포인트 적립·사용 명령 이벤트 수신 — 발행 측 트랜잭션 커밋 직전 처리(EMA·포인트 동시 반영) */
@Slf4j
@Component
@RequiredArgsConstructor
public class PointCommandListener {

	private final PointService pointService;

	@TransactionalEventListener(phase = TransactionPhase.BEFORE_COMMIT)
	public void onEarn(PointEarnCommand command) {
		log.debug(
				"포인트 적립 처리 appCodeId={}, amount={}, purpose={}",
				command.appCodeId(),
				command.amount(),
				command.purpose());
		pointService.earn(command);
	}

	@TransactionalEventListener(phase = TransactionPhase.BEFORE_COMMIT)
	public void onUse(PointUseCommand command) {
		log.debug(
				"포인트 사용 처리 appCodeId={}, amount={}, purpose={}",
				command.appCodeId(),
				command.amount(),
				command.purpose());
		pointService.use(command);
	}
}
