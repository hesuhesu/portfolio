package com.hanahearing.customer.service.callai.application;

import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.customer.service.callai.CallAiFailureCodes;
import com.hanahearing.customer.service.callai.config.CallAiProperties;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/** Stale CLASSIFYING 해제 및 FAILED 스케줄 재분류 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CallAiClassificationRecoveryService {

	private final CallAiClassificationMapper mapper;
	private final CallAiClassificationExecutor classificationExecutor;
	private final CallAiProperties callAiProperties;

	/** 스케줄·기동 시 호출: 복구 후 재분류 시도 */
	public void recover() {
		if (!callAiProperties.getRecovery().isEnabled()) {
			return;
		}
		int batch = callAiProperties.getRecovery().getBatchSize();
		LocalDateTime staleBefore = LocalDateTime.now()
				.minusMinutes(callAiProperties.getRecovery().getStaleClassifyingAfterMinutes());

		List<Long> staleIds = mapper.selectStaleClassifyingRequestIds(staleBefore, batch);
		if (!staleIds.isEmpty()) {
			int released = mapper.releaseStaleClassifyingByIds(staleIds);
			log.warn("[call-ai] released stale CLASSIFYING rows={} (updated={})", staleIds.size(),
					released);
			for (Long requestId : staleIds) {
				retryClassify(requestId);
			}
		}

		int maxRetry = callAiProperties.getRecovery().getMaxRetryCount();
		List<String> codes = CallAiFailureCodes.schedulerRetryableCodesList();
		List<Long> failedIds = mapper.selectRetryableFailedRequestIds(maxRetry, codes, batch);
		for (Long requestId : failedIds) {
			log.info("[call-ai] retry scheduled for FAILED requestId={}", requestId);
			retryClassify(requestId);
		}
	}

	private void retryClassify(Long requestId) {
		try {
			classificationExecutor.classifyIfReady(requestId);
		} catch (Exception e) {
			log.error("[call-ai] recovery classifyIfReady failed requestId={}", requestId, e);
		}
	}
}
