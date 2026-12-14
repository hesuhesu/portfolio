package com.straumann.user.auth.mapper;

import com.straumann.user.auth.dto.entity.SalesUser;
import com.straumann.user.auth.dto.entity.UserAccount;
import com.straumann.user.auth.dto.entity.Vendor;
import com.straumann.user.auth.dto.req.*;
import com.straumann.user.auth.dto.res.ExpiredPasswordUserRes;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.dto.res.SalesRes;
import com.straumann.user.auth.dto.res.VendorRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Mapper
public interface AuthMapper {

    Optional<LoginRes> signIn(String uid);

    void insertMailCode(@Param("user") LoginRes user, @Param("code")String code);

    void insertAccount(@Param("req") CreateAccountReq req);
    void insertVendor(@Param("req") CreateVendorReq req);
    VendorRes selectVendor(String code);

    void insertSales(@Param("req") CreateSalesReq req);

    SalesRes selectSales(String sgrp);

    List<VendorRes> searchVendor(@Param("req") SearchAccountReq req);

    Long searchVendorCount(@Param("req") SearchAccountReq req);

    void deleteVendorList(@Param("list") List<SelectVendorReq> req);

    void deleteAccount(@Param("list") List<SelectAccountReq> selectAccountReqList);

    void patchVendor(@Param("req") PatchVendorReq req);

    List<SalesRes> searchSales(@Param("req") SearchAccountReq req);

    long searchSalesCount(@Param("req") SearchAccountReq req);

    void deleteSalesList(List<SelectSalesReq> req);

    void patchSales(@Param("req") PatchSalesReq req);

    void initialSalesPassword(@Param("list") List<SelectSalesReq> req, @Param("password") String password);

    List<VendorRes> getSalesVendors(@Param("req") SelectSalesReq req);

    void changePassword(String uid, String password);

    Boolean isManageTheVendor(String sgrp, String code);

    List<SalesUser> findSalesUsersBySgrpCodes(@Param("sgrpCodes") List<String> sgrpCodes);
    List<Vendor> findVendorsByCodes(@Param("codes") List<String> codes);
    List<UserAccount> findByUids(@Param("uids") List<String> uids);

    void insertUserAccount(@Param("uid") String uid,
                           @Param("password") String password,
                           @Param("role") String role);

    void insertSalesUser(@Param("sgrpCode") String sgrpCode,
                         @Param("name") String name);

    void updateSalesUserName(@Param("sgrpCode") String sgrpCode,
                             @Param("name") String name);

    void updateVendorByCode(@Param("code") String code,
                            @Param("name") String name,
                            @Param("managerId") String managerId,
                            @Param("representative") String representative,
                            @Param("personInChargeName") String personInChargeName,
                            @Param("contact") String contact,
                            @Param("uemail") String uemail,
                            @Param("typeOfIndustry") String typeOfIndustry,
                            @Param("typeOfBusiness") String typeOfBusiness,
                            @Param("bizNumber") String bizNumber,
                            @Param("city") String city,
                            @Param("street1") String street1,
                            @Param("street2") String street2);

    Boolean isCorrectCode(@Param("user") LoginRes user, @Param("req") IsCorrectCodeReq req);

    boolean isExistVendorHasThisEmail(@Param("code") String code, @Param("uemail") String uemail);

}
