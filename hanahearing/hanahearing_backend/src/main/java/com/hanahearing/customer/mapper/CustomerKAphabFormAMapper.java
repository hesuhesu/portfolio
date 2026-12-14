package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.kaphab.CustomerKAphabFormADto;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** K-APHAB Form A 전용 MyBatis */
@Mapper
public interface CustomerKAphabFormAMapper {

	CustomerKAphabFormADto selectByCustomerId(@Param("customerId") Long customerId);

	int insertFormA(CustomerKAphabFormADto row);

	int updateSurveyOnly(CustomerKAphabFormADto row);

	int updatePdfMeta(
			@Param("customerId") Long customerId,
			@Param("pdfFileKey") String pdfFileKey,
			@Param("pdfGeneratedAt") java.time.LocalDateTime pdfGeneratedAt);

	/** reconcile: wearing=false 이고 q1~q10 이 모두 1~7 이면 1 */
	Integer selectStep2CompleteFlag(@Param("customerId") Long customerId);
}
