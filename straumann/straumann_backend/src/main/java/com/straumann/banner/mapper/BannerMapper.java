package com.straumann.banner.mapper;

import com.straumann.banner.dto.req.UpdateBannerReq;
import com.straumann.banner.dto.req.UploadBannerReq;
import com.straumann.banner.dto.res.GetBannerRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface BannerMapper {
    void insertBanner(@Param("req") UploadBannerReq req);
    int countBanner();
    List<GetBannerRes> getBannerList();
    void updateBanner(@Param("req") UpdateBannerReq req);
    GetBannerRes getBanner(Long bannerId);
    void deleteBanner(Long id);
    List<GetBannerRes> getUsingBannerList();
}
