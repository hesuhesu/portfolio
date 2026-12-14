package com.hanahearing.common.valid;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface AuthValidatorMapper {

	int validateCustomerId(int userId, Long customerId);

	int validateInsuranceDeviceId(int userId, Long insuranceDeviceId);

	int validateOrderId(int userId, Long orderId);

    int validateFranchisePrintAuthority(int franchiseId, String authorityName);

    Integer getFranchiseIdByInsuranceDocumentId(Long insuranceDocumentId);
    
    int validateInsuranceDocumentIds(@Param("userId") int userId, 
                                     @Param("insuranceDocumentIds") List<Long> insuranceDocumentIds);
}
