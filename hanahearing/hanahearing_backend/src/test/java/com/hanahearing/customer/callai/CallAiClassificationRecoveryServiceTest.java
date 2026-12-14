package com.hanahearing.customer.callai;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.customer.service.callai.application.CallAiClassificationExecutor;
import com.hanahearing.customer.service.callai.application.CallAiClassificationRecoveryService;
import com.hanahearing.customer.service.callai.config.CallAiProperties;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class CallAiClassificationRecoveryServiceTest {

	@Mock
	private CallAiClassificationMapper mapper;

	@Mock
	private CallAiClassificationExecutor classificationExecutor;

	private CallAiProperties properties;

	private CallAiClassificationRecoveryService recoveryService;

	@BeforeEach
	void setUp() {
		properties = new CallAiProperties();
		properties.getRecovery().setEnabled(true);
		properties.getRecovery().setBatchSize(20);
		properties.getRecovery().setStaleClassifyingAfterMinutes(15);
		properties.getRecovery().setMaxRetryCount(10);
		recoveryService = new CallAiClassificationRecoveryService(mapper, classificationExecutor,
				properties);
	}

	@Test
	void recover_releasesStaleAndClassifies() {
		when(mapper.selectStaleClassifyingRequestIds(any(), eq(20))).thenReturn(List.of(1L, 2L));
		when(mapper.releaseStaleClassifyingByIds(List.of(1L, 2L))).thenReturn(2);
		when(mapper.selectRetryableFailedRequestIds(anyInt(), anyList(), eq(20))).thenReturn(List.of());

		recoveryService.recover();

		verify(mapper).releaseStaleClassifyingByIds(List.of(1L, 2L));
		verify(classificationExecutor).classifyIfReady(1L);
		verify(classificationExecutor).classifyIfReady(2L);
	}

	@Test
	void recover_retriesFailedWhenPresent() {
		when(mapper.selectStaleClassifyingRequestIds(any(), eq(20))).thenReturn(List.of());
		when(mapper.selectRetryableFailedRequestIds(eq(10), anyList(), eq(20))).thenReturn(List.of(99L));

		recoveryService.recover();

		verify(classificationExecutor).classifyIfReady(99L);
	}

	@Test
	void recover_skipsWhenDisabled() {
		properties.getRecovery().setEnabled(false);
		recoveryService = new CallAiClassificationRecoveryService(mapper, classificationExecutor,
				properties);

		recoveryService.recover();

		verify(mapper, never()).selectStaleClassifyingRequestIds(any(), anyInt());
	}
}
