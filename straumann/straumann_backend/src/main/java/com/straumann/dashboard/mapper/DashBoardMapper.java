package com.straumann.dashboard.mapper;

import com.straumann.dashboard.dto.res.*;
import com.straumann.user.auth.dto.res.LoginRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface DashBoardMapper {
    GetPaymentDashBoardRes getPaymentDashBoard(@Param("user") LoginRes user);

    GetOrderAmountDashBoardRes getOrderAmountDashBoard(@Param("user") LoginRes user);

    GetBalanceDashBoard getBalanceDashBoard(@Param("user") LoginRes user);

    List<GetManyOrderMaterial> getManyPurchaseMaterial(@Param("user") LoginRes user);

    List<GetMonthMaterialRes> getMonthMaterialOrder(@Param("user") LoginRes user);

    List<GetVendorSalesRes> getVendorSales(@Param("user") LoginRes user);

    List<GetTransactionRes> getTransaction(@Param("user") LoginRes user);

    List<GetContractRes> getContract(@Param("user") LoginRes user);
}
