package com.straumann.contract.mapper;

import com.straumann.contract.dto.req.*;
import com.straumann.contract.dto.res.*;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.vendor.transaction.dto.res.DashboardContractBase;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ContractMapper {
    void insertContract(@Param("req") UploadContractReq req);
    void updateContract(@Param("req") UpdateContractReq updateContractReq);
    GetContractRes getContract(Long contractId);
    void deleteContract(Long id);

    List<GetContractListRes> getContractList(@Param("req") GetContractListReq req, @Param("user") LoginRes user);

    int getContractListCount(@Param("req") GetContractListReq req, @Param("user") LoginRes user);

    GetTotalContractRes getTotalContract(@Param("req") GetTotalContractReq req);

    List<SaleHistoryForAllocation> getSalesForAllocation(@Param("codes") List<String> codes);

    List<ContractForAllocation> getContractsForAllocation(@Param("user") LoginRes user, @Param("codes") List<String> codes);

    List<ContractTotalBase> getTotalContractBaseList(@Param("user") LoginRes user, @Param("req") GetTotalContractReq req);

    List<DashboardContractBase> getDashboardContractBaseList(@Param("user") LoginRes user);
}
