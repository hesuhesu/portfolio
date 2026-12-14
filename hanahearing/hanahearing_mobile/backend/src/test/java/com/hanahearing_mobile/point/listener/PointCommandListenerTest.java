package com.hanahearing_mobile.point.listener;

import static org.mockito.Mockito.verify;

import com.hanahearing_mobile.point.event.PointEarnCommand;
import com.hanahearing_mobile.point.event.PointUseCommand;
import com.hanahearing_mobile.point.service.PointService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class PointCommandListenerTest {

	@Mock
	private PointService pointService;

	@InjectMocks
	private PointCommandListener pointCommandListener;

	@Test
	void onEarn_delegatesToPointService() {
		var command = new PointEarnCommand(1L, 100, "EMA_COMPLETE", "detail");

		pointCommandListener.onEarn(command);

		verify(pointService).earn(command);
	}

	@Test
	void onUse_delegatesToPointService() {
		var command = new PointUseCommand(1L, 50, "GIFT_REDEEM", "detail", 9L);

		pointCommandListener.onUse(command);

		verify(pointService).use(command);
	}
}
