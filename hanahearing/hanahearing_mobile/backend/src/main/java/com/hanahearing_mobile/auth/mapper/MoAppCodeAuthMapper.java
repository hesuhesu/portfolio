package com.hanahearing_mobile.auth.mapper;

import com.hanahearing_mobile.auth.dto.MoAppCodeAccountSummaryRow;
import com.hanahearing_mobile.auth.dto.MoAppCodeOtpLoginRow;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface MoAppCodeAuthMapper {

	MoAppCodeOtpLoginRow selectValidOtpByOtp(
			@Param("otp") String otp,
			@Param("expiryMinutes") int expiryMinutes);

	/** 테스트용 백도어 로그인 — customer_id로 앱코드 행 직접 조회 */
	MoAppCodeOtpLoginRow selectOtpLoginRowByCustomerId(@Param("customerId") Long customerId);

	int markOtpUsed(@Param("appCodeOtpHistoryId") Long appCodeOtpHistoryId);

	Long selectAppCodeIdByCode(@Param("code") String code);

	String selectCodeByAppCodeId(@Param("appCodeId") Long appCodeId);

	Long selectCustomerIdByCode(@Param("code") String code);

	List<MoAppCodeAccountSummaryRow> selectAccountSummariesByCodes(@Param("codes") List<String> codes);

	int markTermsAgreedAt(@Param("code") String code);

	int markTutorialEmaCompletedAt(@Param("code") String code);

	int markTutorialGuideCompletedAt(@Param("code") String code);

	int updateFcmTokenBatch(@Param("codes") List<String> codes, @Param("fcmToken") String fcmToken);

	String selectFcmTokenByAppCodeId(@Param("appCodeId") Long appCodeId);

    List<String> selectActiveFcmTokens();
}
