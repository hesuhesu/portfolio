package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRollbackRequestRow;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 서비스 여정 스텝 롤백 요청 */
@Mapper
public interface ServiceJourneyRollbackMapper {

	void insertRollbackRequest(
			@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("journeyStepId") Long journeyStepId,
			@Param("customerId") Long customerId,
			@Param("franchiseId") Long franchiseId,
			@Param("stepNo") int stepNo,
			@Param("requestReason") String requestReason,
			@Param("requestedBy") Long requestedBy);

	ServiceJourneyRollbackRequestRow selectById(@Param("rollbackRequestId") Long rollbackRequestId);

	List<ServiceJourneyRollbackRequestRow> selectList(
			@Param("status") String status,
			@Param("franchiseId") Long franchiseId,
			@Param("customerKeyword") String customerKeyword,
			@Param("orderBy") String orderBy,
			@Param("limit") int limit,
			@Param("offset") int offset);

	int countList(
			@Param("status") String status,
			@Param("franchiseId") Long franchiseId,
			@Param("customerKeyword") String customerKeyword);

	int updateReview(
			@Param("rollbackRequestId") Long rollbackRequestId,
			@Param("status") String status,
			@Param("reviewedBy") Long reviewedBy,
			@Param("reviewMemo") String reviewMemo);

	Long selectCustomerFranchiseId(@Param("customerId") Long customerId);
}
