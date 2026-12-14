package com.hanahearing.franchiseprintauthority.service;


import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityEnum;
import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityItemData;
import com.hanahearing.franchiseprintauthority.dto.request.EditFranchisePrintAuthorityReq;
import com.hanahearing.franchiseprintauthority.dto.response.GetFranchisePrintAuthorityRes;
import com.hanahearing.franchiseprintauthority.mapper.FranchisePrintAuthorityMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class FranchisePrintAuthorityService {

	private final FranchisePrintAuthorityMapper franchisePrintAuthorityMapper;

	public GetFranchisePrintAuthorityRes getFranchisePrintAuthority(Long franchiseId) {
		List<FranchisePrintAuthorityItemData> authorityList =
				franchisePrintAuthorityMapper.getFranchisePrintAuthority(franchiseId);

		return GetFranchisePrintAuthorityRes.builder()
				.franchiseId(franchiseId)
				.authorityList(authorityList)
				.build();
	}

	@Transactional
	public String editFranchisePrintAuthority(
			EditFranchisePrintAuthorityReq editFranchisePrintAuthorityReq) {
		Long franchiseId = editFranchisePrintAuthorityReq.getFranchiseId();

		// 가맹점의 기존 인쇄 권한 삭제
		franchisePrintAuthorityMapper.deleteFranchisePrintAuthority(franchiseId);

		// 입력된 권한이 있으면 권한 저장
		List<String> authorityList = editFranchisePrintAuthorityReq.getAuthorityList();

		if (!authorityList.isEmpty()) {
			authorityList.forEach(authority -> {
				// 유효한 권한명인지 검사
				FranchisePrintAuthorityEnum.isValidCode(authority);

				// 유효하면 권한 저장
				Long result = franchisePrintAuthorityMapper.createFranchisePrintAuthority(franchiseId,
						authority);

				if (result != 1) {
					throw new CommonException(ExceptionCode.FRANCHISE_FAILED_EDIT_PRINT_AUTHORITY);
				}
			});
		}
		// 권한 저장 종료

		return "저장되었습니다.";
	}
}
