package com.hanahearing.customer.mobileappcode.mapper;

import com.hanahearing.customer.mobileappcode.dto.MoAppCodeSummary;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface MoAppCodeMapper {

	MoAppCodeSummary selectMoAppCodeByCustomerId(@Param("customerId") Long customerId);

	MoAppCodeSummary selectMoAppCodeByCode(@Param("code") String code);

	int insertMoAppCode(@Param("customerId") Long customerId, @Param("code") String code);

	int insertMoAppCodeOtpHistory(
			@Param("appCodeId") Long appCodeId,
			@Param("otpIssueUserId") Integer otpIssueUserId,
			@Param("otp") String otp);
}
