package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.kaphab.benefitprofile.CustomerKAphabBenefitProfileDto;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** K-APHAB 24문항 부록 MyBatis */
@Mapper
public interface CustomerKAphabBenefitProfileMapper {

	CustomerKAphabBenefitProfileDto selectByCustomerId(@Param("customerId") Long customerId);

	int insertRow(CustomerKAphabBenefitProfileDto row);

	int updateSurvey(CustomerKAphabBenefitProfileDto row);

	int updatePdfMeta(
			@Param("customerId") Long customerId,
			@Param("pdfFileKey") String pdfFileKey,
			@Param("pdfGeneratedAt") java.time.LocalDateTime pdfGeneratedAt);

	/** reconcile: 초기상담 완료 + 보청기 미착용 24문항 가~사(스텝8) */
	Integer selectStep8BenefitProfileCompleteFlag(@Param("customerId") Long customerId);

	/** reconcile: 미착용+착용 48칸 모두 가~사(스텝11 K-APHAB post) */
	Integer selectStep11BenefitProfilePostCompleteFlag(@Param("customerId") Long customerId);
}
