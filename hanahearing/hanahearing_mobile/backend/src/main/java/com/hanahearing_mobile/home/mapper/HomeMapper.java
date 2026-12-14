package com.hanahearing_mobile.home.mapper;

import com.hanahearing_mobile.home.dto.InsuranceBenefitRow;
import com.hanahearing_mobile.home.dto.NextReserveRow;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface HomeMapper {

	NextReserveRow selectNextReserveByCustomerId(@Param("customerId") Long customerId);

	long countInsuranceDocumentsByCustomerId(@Param("customerId") Long customerId);

	List<InsuranceBenefitRow> selectInsuranceBenefitRowsByCustomerId(
			@Param("customerId") Long customerId);
}
