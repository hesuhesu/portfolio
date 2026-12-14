package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.kioiha.CustomerKIoiHaDto;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** K-IOI-HA(step12) 자동판정용 MyBatis */
@Mapper
public interface CustomerKIoiHaMapper {

	CustomerKIoiHaDto selectByCustomerId(@Param("customerId") Long customerId);

	int insert(CustomerKIoiHaDto row);

	int updateSurveyOnly(CustomerKIoiHaDto row);

	int updatePdfMeta(
			@Param("customerId") Long customerId,
			@Param("pdfFileKey") String pdfFileKey,
			@Param("pdfGeneratedAt") java.time.LocalDateTime pdfGeneratedAt);

	/** reconcile: q1~q7이 모두 유효 범위(1~5)면 1 */
	Integer selectStep12CompleteFlag(@Param("customerId") Long customerId);
}
