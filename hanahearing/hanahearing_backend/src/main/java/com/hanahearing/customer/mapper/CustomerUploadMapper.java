package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.upload.CustomerUploadSearchReq;
import com.hanahearing.domain.CustomerUploadHistory;
import com.hanahearing.domain.UnmappedHearingAid;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface CustomerUploadMapper {


	Integer getFranchiseIdByName(String franchiseName);

	Long getProductIdByName(String productName);

	Integer getChargeIdByLoginId(String loginId);

	void insertHistory(CustomerUploadHistory h);
	void updateStatusMsgById(@Param("historyId") Long historyId,
			@Param("status") String status,
			@Param("msg") String msg);

	CustomerUploadHistory findById(@Param("historyId") Long historyId);


	int insertUnmappedHearingAid(UnmappedHearingAid unmappedHearingAid);

	List<UnmappedHearingAid> getUnmappedHearingAidList(CustomerUploadSearchReq req);

	int getUnmappedHearingAidListCount(CustomerUploadSearchReq req);


}
