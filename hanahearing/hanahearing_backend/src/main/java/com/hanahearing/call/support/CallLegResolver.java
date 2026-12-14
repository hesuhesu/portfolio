package com.hanahearing.call.support;

import com.hanahearing.common.utils.PhoneNumberUtils;
import com.hanahearing.domain.Franchise;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import java.util.Objects;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 통화 발신/착신 leg에서 가맹점·고객 번호 역할을 해석한다. */
@Component
@RequiredArgsConstructor
public class CallLegResolver {

	private final FranchiseMapper franchiseMapper;

	/**
	 * franchise_tel 조회 — <b>callee(착신) 우선</b>, 없으면 caller.
	 * 대부분 수신(고객→가맹)이므로 가맹 회선인 callee를 먼저 확정하고,
	 * 송신(가맹→고객)만 caller로 폴백한다.
	 */
	public Optional<Franchise> findFranchiseByCallLegs(String caller, String callee) {
		Franchise byCallee = findFranchiseByTel(callee);
		if (byCallee != null) {
			return Optional.of(byCallee);
		}
		return Optional.ofNullable(findFranchiseByTel(caller));
	}

	/** call-ai 업로드용: 가맹점 필수. */
	public Franchise requireFranchiseByCallLegs(String caller, String callee) {
		return findFranchiseByCallLegs(caller, callee)
				.orElseThrow(() -> new CommonException(ExceptionCode.NO_FRANCHISE_DATA,
						"caller 또는 callee로 매칭되는 가맹점(franchise_tel)이 없습니다."));
	}

	/**
	 * 확정된 가맹점에 대해 고객 전화 leg를 반환한다.
	 * 인바운드: caller, 아웃바운드: callee (일반 케이스).
	 * franchise_tel 은 "0232889305|07049231876" 처럼 파이프 구분 다건일 수 있음
	 * (selectFranchiseByTel 파이프 세그먼트 exact 와 동일 기준).
	 */
	public String resolveCustomerPhoneLeg(String caller, String callee, Franchise franchise) {
		Objects.requireNonNull(franchise, "가맹점이 확정되어야 합니다.");
		String callerDigits = PhoneNumberUtils.normalizeDigitsOnly(caller);
		String calleeDigits = PhoneNumberUtils.normalizeDigitsOnly(callee);
		// 가맹 회선이 caller면 고객은 callee, 반대면 caller
		if (franchiseTelContains(franchise.getFranchiseTel(), callerDigits)) {
			return callee;
		}
		if (franchiseTelContains(franchise.getFranchiseTel(), calleeDigits)) {
			return caller;
		}
		throw new CommonException(ExceptionCode.INVALID_REQUEST,
				"가맹점과 통화 발신·착신 번호가 일치하지 않습니다.");
	}

	/** franchise_tel 세그먼트(하이픈/파이프) 중 하나와 숫자만 비교해 일치 여부. */
	public static boolean franchiseTelContains(String franchiseTelRaw, String digits) {
		if (digits == null || franchiseTelRaw == null || franchiseTelRaw.isBlank()) {
			return false;
		}
		for (String part : franchiseTelRaw.split("\\|")) {
			String normalizedPart = PhoneNumberUtils.normalizeDigitsOnly(part);
			if (digits.equals(normalizedPart)) {
				return true;
			}
		}
		return false;
	}

	private Franchise findFranchiseByTel(String rawTel) {
		if (!hasCallLegPhoneNumber(rawTel)) {
			return null;
		}
		String telDigits = PhoneNumberUtils.normalizeDigitsOnly(rawTel);
		return telDigits == null ? null : franchiseMapper.selectFranchiseByTel(telDigits);
	}

	public static boolean hasCallLegPhoneNumber(String rawTel) {
		return rawTel != null && !rawTel.isBlank();
	}
}
