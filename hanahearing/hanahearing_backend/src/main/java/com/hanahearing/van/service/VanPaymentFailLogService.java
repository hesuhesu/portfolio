package com.hanahearing.van.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.common.MailSendManager;
import com.hanahearing.domain.VanPaymentFailLog;
import com.hanahearing.exception.CommonException;
import com.hanahearing.van.dto.model.RequestPaymentReceiveData;
import com.hanahearing.van.dto.model.RequestPaymentReqBase;
import com.hanahearing.van.dto.request.CreateVanPaymentFailLogRequest;
import com.hanahearing.van.mapper.VanPaymentFailLogMapper;
import java.time.OffsetDateTime;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

/** VAN 결제 실패 로그 적재 (결제 트랜잭션과 분리). */
@Service
@RequiredArgsConstructor
@Slf4j
public class VanPaymentFailLogService {

	private static final String DEFAULT_NOTIFY_EMAIL = "support@g9soft.com";

	private final VanPaymentFailLogMapper vanPaymentFailLogMapper;
	private final ObjectMapper objectMapper;
	private final MailSendManager mailSendManager;

	@Value("${van.fail-log.notify-email:" + DEFAULT_NOTIFY_EMAIL + "}")
	private String notifyEmail;

	/** BE /requestPayment 실패 시 조용히 적재 (실패해도 원 예외 유지). */
	public void logBePersistQuietly(CreateVanPaymentFailLogRequest req) {
		try {
			if (req.getLogSource() == null) {
				req.setLogSource("BE");
			}
			if (req.getPhase() == null) {
				req.setPhase("BE_PERSIST");
			}
			if (req.getOperation() == null) {
				req.setOperation("PAY");
			}
			insert(req);
		} catch (Exception e) {
			log.warn("van_payment_fail_log BE_PERSIST insert failed: {}", e.getMessage());
		}
	}

	/** FE 신고 insert — franchise 비어 있으면 도메인 PK로 보강. */
	@Transactional(propagation = Propagation.REQUIRES_NEW)
	public Long insert(CreateVanPaymentFailLogRequest req) {
		fillFranchiseIdFromDomain(req);
		VanPaymentFailLog row = VanPaymentFailLog.builder()
				.correlationId(req.getCorrelationId())
				.phase(req.getPhase())
				.domainType(req.getDomainType())
				.saleId(req.getSaleId())
				.experienceId(req.getExperienceId())
				.repairId(req.getRepairId())
				.franchiseId(req.getFranchiseId())
				.customerId(req.getCustomerId())
				.userId(req.getUserId())
				.paymentType(req.getPaymentType())
				.operation(req.getOperation() != null ? req.getOperation() : "PAY")
				.paidAmount(req.getPaidAmount())
				.paidAmountTax(req.getPaidAmountTax())
				.paidAmountNoTax(req.getPaidAmountNoTax())
				.installmentMonth(req.getInstallmentMonth())
				.vanStatusCode(req.getVanStatusCode())
				.vanRejectCode(req.getVanRejectCode())
				.approvalNumber(req.getApprovalNumber())
				.uniqueTransactionId(req.getUniqueTransactionId())
				.exceptionCode(req.getExceptionCode())
				.errorMessage(truncate(req.getErrorMessage(), 4000))
				.requestPayload(truncate(req.getRequestPayload(), 8000))
				.responsePayload(truncate(req.getResponsePayload(), 8000))
				.vanRequestedAt(req.getVanRequestedAt())
				.vanRespondedAt(req.getVanRespondedAt())
				.loggedAt(OffsetDateTime.now())
				.durationMs(req.getDurationMs())
				.clientSource(req.getClientSource())
				.logSource(req.getLogSource() != null ? req.getLogSource() : "FE")
				.build();

		vanPaymentFailLogMapper.insert(row);
//		notifyInsertedRowAfterCommit(row);
		return row.getVanPaymentFailLogId();
	}

	/** 커밋 후 JSON 메일 알림 (실패해도 insert 결과는 유지). */
	private void notifyInsertedRowAfterCommit(VanPaymentFailLog row) {
		Runnable send = () -> notifyInsertedRowQuietly(row);
		if (TransactionSynchronizationManager.isSynchronizationActive()) {
			TransactionSynchronizationManager.registerSynchronization(
					new TransactionSynchronization() {
						@Override
						public void afterCommit() {
							send.run();
						}
					});
		} else {
			send.run();
		}
	}

	/** insert 행을 JSON 메일로 알림 (실패해도 insert 결과는 유지). */
	private void notifyInsertedRowQuietly(VanPaymentFailLog row) {
		try {
			String json = objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(row);
			String subject = String.format(
					"[VAN 결제 실패] %s %s id=%s",
					row.getDomainType(),
					row.getPhase(),
					row.getVanPaymentFailLogId());
			mailSendManager.sendPlainMail(notifyEmail, subject, json);
		} catch (Exception e) {
			log.warn("van_payment_fail_log mail notify failed: {}", e.getMessage());
		}
	}

	/** sale/experience/repair PK로 franchise_id 조회 (요청에 없을 때). */
	private void fillFranchiseIdFromDomain(CreateVanPaymentFailLogRequest req) {
		if (req == null || req.getFranchiseId() != null) {
			return;
		}
		try {
			Long franchiseId = null;
			if (req.getSaleId() != null) {
				franchiseId = vanPaymentFailLogMapper.findFranchiseIdBySaleId(req.getSaleId());
			} else if (req.getExperienceId() != null) {
				franchiseId = vanPaymentFailLogMapper.findFranchiseIdByExperienceId(
						req.getExperienceId());
			} else if (req.getRepairId() != null) {
				franchiseId = vanPaymentFailLogMapper.findFranchiseIdByRepairId(req.getRepairId());
			}
			req.setFranchiseId(franchiseId);
		} catch (Exception e) {
			log.warn("van fail log franchise resolve failed: {}", e.getMessage());
		}
	}

	/** 판매 결제 요청 실패 로그 조립. */
	public void logSaleBePersist(RequestPaymentReqBase req, Long saleId, RuntimeException e) {
		logBePersistQuietly(buildFromPaymentReq(req, "SALE", saleId, null, null, e));
	}

	/** 체험 결제 요청 실패 로그 조립. */
	public void logExperienceBePersist(RequestPaymentReqBase req, Long experienceId,
			RuntimeException e) {
		logBePersistQuietly(buildFromPaymentReq(req, "EXPERIENCE", null, experienceId, null, e));
	}

	/** 수리 결제 요청 실패 로그 조립. */
	public void logRepairBePersist(RequestPaymentReqBase req, Long repairId, RuntimeException e) {
		logBePersistQuietly(buildFromPaymentReq(req, "REPAIR", null, null, repairId, e));
	}

	private CreateVanPaymentFailLogRequest buildFromPaymentReq(RequestPaymentReqBase req,
			String domainType, Long saleId, Long experienceId, Long repairId, RuntimeException e) {
		RequestPaymentReceiveData van = req != null ? req.getRequestPaymentReceiveData() : null;
		String exceptionCode = null;
		String errorMessage = e != null ? e.getMessage() : null;
		if (e instanceof CommonException ce) {
			exceptionCode = ce.getCode();
			errorMessage = ce.getMessage();
		}

		return CreateVanPaymentFailLogRequest.builder()
				.correlationId(req != null ? req.getCorrelationId() : null)
				.phase("BE_PERSIST")
				.domainType(domainType)
				.saleId(saleId)
				.experienceId(experienceId)
				.repairId(repairId)
				.userId(req != null ? req.getRegisteredBy() : null)
				.paymentType(req != null ? req.getPaymentType() : null)
				.operation("PAY")
				.paidAmount(req != null ? req.getPaidAmount() : null)
				.paidAmountTax(req != null ? req.getPaidAmountTax() : null)
				.paidAmountNoTax(req != null ? req.getPaidAmountNoTax() : null)
				.installmentMonth(req != null ? req.getInstallmentMonth() : null)
				.vanStatusCode(van != null ? van.getStatusCode() : null)
				.vanRejectCode(van != null ? van.getRejectCode() : null)
				.approvalNumber(van != null ? van.getApprovalNumber() : null)
				.uniqueTransactionId(van != null ? van.getUniqueTransactionId() : null)
				.exceptionCode(exceptionCode)
				.errorMessage(errorMessage)
				.responsePayload(toJsonQuietly(van))
				.logSource("BE")
				.clientSource(req != null ? req.getClientSource() : null)
				.build();
	}

	private String toJsonQuietly(Object value) {
		if (value == null) {
			return null;
		}
		try {
			return objectMapper.writeValueAsString(value);
		} catch (Exception e) {
			return String.valueOf(value);
		}
	}

	private static String truncate(String value, int max) {
		if (value == null || value.length() <= max) {
			return value;
		}
		return value.substring(0, max);
	}
}
