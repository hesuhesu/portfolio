package com.straumann.vendor.common.mapper;

import com.straumann.user.auth.dto.res.VendorRes;
import com.straumann.vendor.common.dto.req.GetVendorDetailReq;
import com.straumann.vendor.common.dto.res.GetVendorDetailRes;
import com.straumann.vendor.common.dto.res.GetVendorListRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface CommonMapper {
    List<GetVendorListRes> getVendorListResWithSales(@Param("managerIds") List<String> managerIds);
    VendorRes selectVendorWithSales(String managerId);
    GetVendorDetailRes selectVendorDetail(@Param("req") GetVendorDetailReq req);
}
