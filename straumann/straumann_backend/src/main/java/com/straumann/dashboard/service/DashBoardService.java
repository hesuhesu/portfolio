package com.straumann.dashboard.service;

import com.straumann.banner.dto.res.GetBannerRes;
import com.straumann.banner.mapper.BannerMapper;
import com.straumann.contract.service.ContractService;
import com.straumann.dashboard.dto.res.*;
import com.straumann.dashboard.mapper.DashBoardMapper;
import com.straumann.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class DashBoardService {
    private final DashBoardMapper dashBoardMapper;
    private final BannerMapper bannerMapper;
    private final ContractService contractService;


    @Transactional(readOnly = true)
    public GetPaymentDashBoardRes getPaymentDashBoard(LoginRes user) {
        return dashBoardMapper.getPaymentDashBoard(user);
    }

    @Transactional(readOnly = true)
    public GetOrderAmountDashBoardRes getOrderAmountDashBoard(LoginRes user) {
        return dashBoardMapper.getOrderAmountDashBoard(user);
    }

    @Transactional(readOnly = true)
    public GetBalanceDashBoard getBalanceDashBoard(LoginRes user) {
        return dashBoardMapper.getBalanceDashBoard(user);
    }

    @Transactional(readOnly = true)
    public List<GetManyOrderMaterial> getManyPurchaseMaterial(LoginRes user) {
        return dashBoardMapper.getManyPurchaseMaterial(user);
    }

    @Transactional(readOnly = true)
    public List<GetMonthMaterialRes> getMonthMaterialOrder(LoginRes user) {
        return dashBoardMapper.getMonthMaterialOrder(user);
    }

    @Transactional(readOnly = true)
    public List<GetVendorSalesRes> getVendorSales(LoginRes user) {
        return dashBoardMapper.getVendorSales(user);
    }

    @Transactional(readOnly = true)
    public List<GetTransactionRes> getTransaction(LoginRes user) {
        return dashBoardMapper.getTransaction(user);
    }

    @Transactional(readOnly = true)
    public List<GetContractRes> getContract(LoginRes user) {
        return contractService.getDashboardContracts(user);
    }

    @Transactional(readOnly = true)
    public List<GetBannerRes> getBanner(LoginRes user) {
        return bannerMapper.getUsingBannerList();
    }
}
