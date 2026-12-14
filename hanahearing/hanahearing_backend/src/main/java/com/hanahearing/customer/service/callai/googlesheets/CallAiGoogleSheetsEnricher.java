package com.hanahearing.customer.service.callai.googlesheets;

import com.hanahearing.call.support.CallLegResolver;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerAddress;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.User;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Component;

/** inquirySheetRow 를 분류·confirm 단계별로 보강한다. */
@Component
@RequiredArgsConstructor
public class CallAiGoogleSheetsEnricher {

	private final CustomerMapper customerMapper;
	private final FranchiseMapper franchiseMapper;
	private final CallLegResolver callLegResolver;

	/** 분류 직후 append: H=고객 leg, I/J는 GPT(전사) 값 유지 */
	public InquirySheetRow overlayForClassification(RequestRow request, InquirySheetRow base) {
		if (base == null) {
			return null;
		}
		applyCustomerContactNumber(request, base);
		return base;
	}

	/**
	 * confirm update: I=DB 고객명, J=전사 값 없을 때만 대표 주소, H=고객 leg, U=예약 저장 여부.
	 */
	public InquirySheetRow overlayForConfirmUpdate(
			InquirySheetRow base,
			Long customerId,
			RequestRow request,
			boolean saveReservationInThisConfirm,
			boolean needsReservation) {
		if (base == null) {
			return null;
		}
		applyCustomerContactNumber(request, base);
		Customer customer = customerId == null ? null : customerMapper.selectCustomerById(customerId);
		if (customer != null && StringUtils.isNotBlank(customer.getName())) {
			base.setCustomerName(customer.getName());
		}
		if (StringUtils.isBlank(base.getResidence())) {
			String residence = resolveRepresentativeResidence(customerId);
			if (StringUtils.isNotBlank(residence)) {
				base.setResidence(residence);
			}
		}
		base.setHasReservation(
				saveReservationInThisConfirm && needsReservation ? "O" : "X");
		return base;
	}

	/** inquirySheetRow·H열·중복 검사 — {@link CallLegResolver}로 인·아웃바운드 고객 leg 사용 */
	public void applyCustomerContactNumber(RequestRow request, InquirySheetRow row) {
		if (request == null || row == null) {
			return;
		}
		String customerPhone = resolveCustomerContactPhone(request);
		if (StringUtils.isNotBlank(customerPhone)) {
			row.setContactNumber(customerPhone);
		}
	}

	/** 시트 H열·중복 검사용 고객 전화 leg (가맹점 leg의 반대편). */
	public String resolveCustomerContactPhone(RequestRow request) {
		if (request == null || request.getFranchiseId() == null) {
			return null;
		}
		if (!CallLegResolver.hasCallLegPhoneNumber(request.getCaller())
				|| !CallLegResolver.hasCallLegPhoneNumber(request.getCallee())) {
			return null;
		}
		Franchise franchise = franchiseMapper.getFranchiseDetail(request.getFranchiseId().intValue());
		if (franchise == null) {
			return null;
		}
		return callLegResolver.resolveCustomerPhoneLeg(
				request.getCaller(), request.getCallee(), franchise);
	}

	/** 담당자 표시명 — 로그인 사용자 이름 */
	public String resolveManagerName(User user) {
		if (user == null || StringUtils.isBlank(user.getName())) {
			return "";
		}
		return user.getName();
	}

	private String resolveRepresentativeResidence(Long customerId) {
		if (customerId == null) {
			return null;
		}
		List<CustomerAddress> addresses = customerMapper.selectCustomerAddressList(customerId);
		if (addresses == null || addresses.isEmpty()) {
			return null;
		}
		CustomerAddress chosen = addresses.stream()
				.filter(a -> Boolean.TRUE.equals(a.getDefaultFlag()))
				.findFirst()
				.orElse(addresses.get(0));
		if (chosen == null || StringUtils.isBlank(chosen.getAddress())) {
			return null;
		}
		String type = chosen.getAddressType();
		if (StringUtils.isNotBlank(type)) {
			return type + " " + chosen.getAddress();
		}
		return chosen.getAddress();
	}
}
