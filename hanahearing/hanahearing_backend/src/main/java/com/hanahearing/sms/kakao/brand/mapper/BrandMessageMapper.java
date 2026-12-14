package com.hanahearing.sms.kakao.brand.mapper;

import com.hanahearing.domain.SmsFranchiseBrandTemplate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface BrandMessageMapper {

	SmsFranchiseBrandTemplate getMatch(@Param("franchiseId") Long franchiseId,
		@Param("smsType") String smsType);

	List<SmsFranchiseBrandTemplate> getMatchListByFranchise(@Param("franchiseId") Long franchiseId);

	void insertMatch(SmsFranchiseBrandTemplate match);

	void updateMatch(SmsFranchiseBrandTemplate match);

	/** 지정 (franchiseId, smsType) 매칭 row 의 브랜드 메시지 발송 여부만 업데이트. template_code 는 유지. */
	void updateBrandSendYn(@Param("franchiseId") Long franchiseId,
		@Param("smsType") String smsType,
		@Param("brandSendYn") String brandSendYn);

	void deleteMatch(@Param("franchiseId") Long franchiseId, @Param("smsType") String smsType);
}
