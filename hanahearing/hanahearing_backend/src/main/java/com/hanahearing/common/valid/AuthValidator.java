package com.hanahearing.common.valid;

import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.domain.User;
import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityEnum;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthValidator {

	private final AuthValidatorMapper authValidatorMapper;
	private final CustomerMapper customerMapper;

	/**
	 * user 사용자가 customerId에 권한이 있는지 확인합니다.
	 *
	 * @param user
	 * @param customerId
	 * @return
	 */
	public boolean validateAuthCustomerId(User user, Long customerId) {
		return "1".equals(user.getRole())
				|| authValidatorMapper.validateCustomerId(user.getUserId(), customerId) > 0;
	}

	/**
	 * user 사용자가 franchiseId에 권한이 있는지 확인합니다.
	 *
	 * @param user
	 * @param franchiseId
	 * @return
	 */
	public boolean validateFranchiseId(User user, Integer franchiseId) {
		return UserFranchiseAccess.canAccessFranchise(user, franchiseId);
	}

	/**
	 * user 사용자가 franchiseId에 권한이 있는지 확인합니다.
	 *
	 * @param user
	 * @param franchiseIds
	 * @return
	 */
	public boolean validateFranchiseIds(User user, List<Integer> franchiseIds) {
		if (UserFranchiseAccess.isHqRole(user) || UserFranchiseAccess.hasGlobalFranchiseScope(user)) {
			return true;
		}
		return user.getFranchiseIds() != null && user.getFranchiseIds().containsAll(franchiseIds);
	}

	/**
	 * user 사용자가 orderId에 권한이 있는지 확인합니다.
	 *
	 * @param user
	 * @param orderId
	 * @return
	 */
	public boolean validateAuthOrderId(User user, Long orderId) {
		return "1".equals(user.getRole())
				|| authValidatorMapper.validateOrderId(user.getUserId(), orderId) > 0;
	}

	/**
	 * user 사용자가 insuranceDocumentId에 권한이 있는지 확인합니다. insuranceDocumentId로 franchiseId를 조회하여 권한을
	 * 검증합니다.
	 *
	 * @param user
	 * @param insuranceDocumentId
	 * @return
	 */
	public boolean validateAuthInsuranceDocumentId(User user, Long insuranceDocumentId) {
		if ("1".equals(user.getRole())) {
			return true;
		}

		// insuranceDocumentId로 franchiseId 조회
		Integer franchiseId = authValidatorMapper.getFranchiseIdByInsuranceDocumentId(
				insuranceDocumentId);
		if (franchiseId == null) {
			return true;
		}

		// franchiseId로 권한 검증
		return validateFranchiseId(user, franchiseId);
	}

	/**
	 * user 사용자가 여러 insuranceDocumentId들에 대한 권한이 있는지 확인합니다. 모든 문서가 사용자가 접근 가능한 가맹점에 속해야 true를 반환합니다.
	 *
	 * @param user
	 * @param insuranceDocumentIds
	 * @return
	 */
	public boolean validateAuthInsuranceDocumentIds(User user, List<Long> insuranceDocumentIds) {
		if ("1".equals(user.getRole())) {
			return true;
		}

		if (insuranceDocumentIds == null || insuranceDocumentIds.isEmpty()) {
			return false;
		}

		// 모든 문서가 사용자가 접근 가능한 가맹점에 속하는지 확인
		int validCount = authValidatorMapper.validateInsuranceDocumentIds(
				user.getUserId(), insuranceDocumentIds);

		return validCount == insuranceDocumentIds.size();
	}

	/**
	 * franchiseId 가맹점에 authorityName에 해당하는 인쇄 권한이 있는지 확인합니다.
	 *
	 * @param user
	 * @param franchiseId
	 * @param authorityName
	 * @return
	 */
	public boolean validateFranchisePrintAuthority(User user, int franchiseId, String authorityName) {
		// 유효한 권한명인지 확인
		FranchisePrintAuthorityEnum.isValidCode(authorityName);

		return UserFranchiseAccess.hasGlobalFranchiseScope(user)
				|| authValidatorMapper.validateFranchisePrintAuthority(franchiseId, authorityName) > 0;
	}

	public boolean validateMemoId(User user, Long memoId) {
		// 유효한 권한명인지 확인
		Long customerId = customerMapper.selectMemo(memoId).getCustomerId();

		return validateAuthCustomerId(user, customerId);
	}

	/**
	 * 관리자 권한 여부 확인 (role = "1")
	 */
	public boolean validateIsAdmin(User user) {
		return user != null && "1".equals(user.getRole());
	}
}
