package com.hanahearing.franchiseprintauthority.mapper;

import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityItemData;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;


@Mapper
public interface FranchisePrintAuthorityMapper {

	List<FranchisePrintAuthorityItemData> getFranchisePrintAuthority(Long franchiseId);

	void deleteFranchisePrintAuthority(Long franchiseId);

	Long createFranchisePrintAuthority(Long franchiseId, String authority);
}
