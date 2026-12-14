package com.healingsam.angeljournal.owner.adminsettings.banner.mapper;

import com.healingsam.angeljournal.user.domain.Adminsettings;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface BannerMapper {

    List<Adminsettings> selectMainBanners();

    Optional<Adminsettings> selectMainBannerData(String attrName);

    int updateMainBanners(String attrName, String attrValue);
}
