package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.merge.CustomerDuplicateReq;
import com.hanahearing.customer.dto.merge.CustomerDuplicateInfoRes;
import com.hanahearing.domain.Customer;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface CustomerMergeMapper {



	Customer selectById(@Param("customerId") Long customerId);


	List<CustomerDuplicateInfoRes> selectDuplicateCustomers(CustomerDuplicateReq req);


	void deactivateCustomer(@Param("customerId") Long customerId);

	void updateRemarks(@Param("customerId") Long customerId, String remarks);



//	병합 시 fk 업데이트 항목


	void updateAssistiveDeviceClaimFileCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateAudiogramCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateCallHistoryCustomerCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId, Long callHistoryCustomerPhoneNumberId);
	void updateConsultationCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateCustomerAddressCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateCustomerExtraInfoCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateCustomerFileCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateCustomerHearingAidCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateCustomerPhoneNumberCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateCustomerTermsAgreementCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateExperienceCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateHearingAidFittingBenefitClaimFileCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateInsuranceAccessoryCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateInsuranceDeviceCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateRepairCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateReserveCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);
	void updateSaleCustomerIdByMerge(@Param("oldCustomerId") Long oldId, @Param("newCustomerId") Long newId);



}
