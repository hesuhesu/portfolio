package com.hanahearing.customer.service.callai.application;

import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingConfirmRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

/** confirm 시 고객 해소(기존 선택·신규 등록) 및 request/result/file 동기화 */
@Service
@RequiredArgsConstructor
public class CallAiCustomerResolutionService {

	private final CallAiClassificationMapper mapper;
	private final CustomerMapper customerMapper;
	private final CustomerService customerService;

	public ResolvedCustomer resolveForConfirm(RequestRow request, PendingConfirmRequest payload,
			User user) {
		if (payload == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		if (request.getCustomerId() != null && (payload.getResolutionType() == null
				|| payload.getResolutionType().isBlank())) {
			return new ResolvedCustomer(request.getCustomerId(), request.getMatchedPhoneNumber());
		}
		if ("EXISTING".equals(payload.getResolutionType())) {
			return resolveExistingCustomer(payload);
		}
		if ("NEW".equals(payload.getResolutionType())) {
			return createNewCustomer(request, payload, user);
		}
		throw new CommonException(ExceptionCode.INVALID_REQUEST);
	}

	/** 고객 해소 결과를 request/result/file에 동기화 */
	public RequestRow syncResolvedCustomerIfNeeded(Long requestId, RequestRow request,
			ResolvedCustomer resolvedCustomer) {
		boolean customerChanged = !Objects.equals(request.getCustomerId(), resolvedCustomer.customerId());
		boolean phoneChanged = !Objects.equals(request.getMatchedPhoneNumber(),
				resolvedCustomer.matchedPhoneNumber());
		boolean unresolved = !CallAiClassificationStatus.RESOLUTION_RESOLVED
				.equals(request.getCustomerResolutionStatus());
		if (!customerChanged && !phoneChanged && !unresolved) {
			return request;
		}
		RequestRow resolutionUpdate = RequestRow.builder()
				.requestId(requestId)
				.customerId(resolvedCustomer.customerId())
				.matchedPhoneNumber(resolvedCustomer.matchedPhoneNumber())
				.customerResolutionStatus(CallAiClassificationStatus.RESOLUTION_RESOLVED)
				.build();
		mapper.updateRequestCustomerResolution(resolutionUpdate);
		mapper.updateResultCustomerByRequestId(requestId, resolvedCustomer.customerId());
		mapper.updateRecordingFileCustomerByRequestId(requestId, resolvedCustomer.customerId());
		mapper.updateTranscriptFileCustomerByRequestId(requestId, resolvedCustomer.customerId());
		return mapper.selectRequestById(requestId);
	}

	private ResolvedCustomer resolveExistingCustomer(PendingConfirmRequest payload) {
		if (payload.getSelectedCustomerId() != null) {
			return new ResolvedCustomer(payload.getSelectedCustomerId(), null);
		}
		if (payload.getSelectedCustomerPhoneNumberId() == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		CustomerPhoneNumber customerPhoneNumber = customerMapper
				.selectCustomerPhoneNumberById(payload.getSelectedCustomerPhoneNumberId());
		if (customerPhoneNumber == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		return new ResolvedCustomer(customerPhoneNumber.getCustomerId(), customerPhoneNumber.getNumber());
	}

	private ResolvedCustomer createNewCustomer(RequestRow request, PendingConfirmRequest payload,
			User user) {
		CustomerRegisterRequest newCustomer = payload.getNewCustomer();
		if (newCustomer == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		if (newCustomer.getFranchiseId() == null && request.getFranchiseId() != null) {
			newCustomer.setFranchiseId(request.getFranchiseId().intValue());
		}
		if (newCustomer.getChargeUserId() == null && user != null && user.getUserId() != null) {
			newCustomer.setChargeUserId(user.getUserId());
		}
		Long customerId = customerService.createCustomer(newCustomer);
		return new ResolvedCustomer(customerId, extractRepresentativePhoneNumber(newCustomer));
	}

	private String extractRepresentativePhoneNumber(CustomerRegisterRequest request) {
		if (request.getCustomerPhoneNumberList() == null
				|| request.getCustomerPhoneNumberList().isEmpty()) {
			return null;
		}
		return request.getCustomerPhoneNumberList().stream()
				.filter(phoneNumber -> Boolean.TRUE.equals(phoneNumber.getDefaultFlag()))
				.map(CustomerRegisterRequest.PhoneNumber::getNumber)
				.filter(Objects::nonNull)
				.findFirst()
				.orElse(request.getCustomerPhoneNumberList().get(0).getNumber());
	}

	public record ResolvedCustomer(Long customerId, String matchedPhoneNumber) {
	}
}
