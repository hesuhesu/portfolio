package com.material.vendor.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.material.common.exception.CommonExceptions;
import com.material.vendor.dto.req.GetVendorReq;
import com.material.vendor.dto.req.SetVendorReq;
import com.material.vendor.dto.req.UpdVendorReq;
import com.material.vendor.dto.res.GetVendorCountRes;
import com.material.vendor.dto.res.GetVendorRes;
import com.material.vendor.mapper.VendorMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import static com.material.common.exception.enums.ExceptionEnum.ALREADY_REGISTERED_VENDOR;

@Service
@RequiredArgsConstructor
@Slf4j
public class VendorService {

    private final VendorMapper vendorMapper;

    public GetVendorCountRes getVendorList(GetVendorReq req) {
    	
    	List<GetVendorRes> list = vendorMapper.getVendorList(req);
    	Integer totalCount = vendorMapper.getVendorListCount(req);
        
    	return GetVendorCountRes.builder()
                .totalCount(totalCount)
                .list(list)
                .build();
    }

    public GetVendorRes getVendorDetail(Long id) {
        return vendorMapper.getVendorDetail(id);
    }

    @Transactional
    public GetVendorRes createVendor(SetVendorReq req) {
        assertVendorNameUnique(req.getSiteId(), req.getVendorName(), null);
        vendorMapper.insertVendor(req);
        return vendorMapper.getVendorDetail(req.getVendorId());
    }

    @Transactional
    public GetVendorRes updateVendor(Long id, UpdVendorReq req) {
        GetVendorRes existing = vendorMapper.getVendorDetail(id);
        if (existing != null && req.getVendorName() != null && !req.getVendorName().isBlank()) {
            assertVendorNameUnique(existing.getSiteId(), req.getVendorName(), id);
        }
        vendorMapper.updateVendor(id, req);
        return vendorMapper.getVendorDetail(id);
    }

    private void assertVendorNameUnique(Long siteId, String vendorName, Long excludeVendorId) {
        if (siteId == null || vendorName == null || vendorName.isBlank()) {
            return;
        }
        Boolean exists = vendorMapper.existsBySiteIdAndVendorName(
                siteId, vendorName.trim(), excludeVendorId);
        if (Boolean.TRUE.equals(exists)) {
            log.warn("거래처명 중복 - siteId : {}, vendorName : {}, excludeVendorId : {}",
                    siteId, vendorName, excludeVendorId);
            throw new CommonExceptions(ALREADY_REGISTERED_VENDOR);
        }
    }

    @Transactional
    public void deleteVendor(Long id) {

        vendorMapper.deleteVendor(id);
    }
}

