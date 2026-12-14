package com.hanahearing.sms.kakao.alim.mapper;

import com.hanahearing.domain.SmsFranchiseKakaoTemplate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface KakaoMessageMapper {

	SmsFranchiseKakaoTemplate getMatch(@Param("franchiseId") Long franchiseId,
		@Param("smsType") String smsType);

	List<SmsFranchiseKakaoTemplate> getMatchListByFranchise(@Param("franchiseId") Long franchiseId);

	void insertMatch(SmsFranchiseKakaoTemplate match);

	void updateMatch(SmsFranchiseKakaoTemplate match);

	/** 지정 (franchiseId, smsType) 매칭 row 의 카카오톡 발송 여부만 업데이트. template_code 는 유지. */
	void updateKakaoSendYn(@Param("franchiseId") Long franchiseId,
		@Param("smsType") String smsType,
		@Param("kakaoSendYn") String kakaoSendYn);

	void deleteMatch(@Param("franchiseId") Long franchiseId, @Param("smsType") String smsType);
}
