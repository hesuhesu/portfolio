package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.consult.SearchConsultReq;
import com.hanahearing.domain.CustomerConsult;
import com.hanahearing.domain.CustomerConsultRecommendation;
import com.hanahearing.domain.CustomerUploadHistory;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface CustomerConsultMapper {




	int insertCustomerConsult(CustomerConsult consult);

	// 디테일 배치 저장
	int insertConsultRecommendations(@Param("list") List<CustomerConsultRecommendation> list);

	List<CustomerConsult> getCustomerConsultList(SearchConsultReq req);

	int getCustomerConsultListCount(SearchConsultReq req);

	// 저장 후 결과 조회용 (옵션)
	CustomerConsult findConsultById(@Param("customerConsultId") Long customerConsultId);

	CustomerConsult getCustomerConsultDetail(@Param("customerConsultId") Long customerConsultId);

	List<CustomerConsultRecommendation> findRecommendationsByConsultId(@Param("customerConsultId") Long customerConsultId);



}
