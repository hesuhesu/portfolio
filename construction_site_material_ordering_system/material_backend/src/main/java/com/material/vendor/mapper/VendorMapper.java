package com.material.vendor.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.material.vendor.dto.req.GetVendorReq;
import com.material.vendor.dto.req.SetVendorReq;
import com.material.vendor.dto.req.UpdStatusVendorReq;
import com.material.vendor.dto.req.UpdVendorReq;
import com.material.vendor.dto.res.GetVendorRes;

@Mapper
public interface VendorMapper {

    List<GetVendorRes> getVendorList(GetVendorReq req);
    
    Integer getVendorListCount(GetVendorReq req);

    GetVendorRes getVendorDetail(Long id);

    Boolean existsBySiteIdAndVendorName(
            @Param("siteId") Long siteId,
            @Param("vendorName") String vendorName,
            @Param("excludeVendorId") Long excludeVendorId
    );

    int insertVendor(SetVendorReq req);

    int updateVendor(@Param("id") Long id, @Param("req") UpdVendorReq req);

    int deleteVendor(@Param("id") Long id);

    Long getSiteId(Long vendorId);
}
