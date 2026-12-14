package com.healingsam.angeljournal.owner.adminsettings.banner.service;

import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.owner.adminsettings.banner.dto.req.MainBannerModifyReq;
import com.healingsam.angeljournal.owner.adminsettings.banner.dto.res.BannerListRes;
import com.healingsam.angeljournal.owner.adminsettings.banner.enums.MainBannerDataType;
import com.healingsam.angeljournal.owner.adminsettings.banner.mapper.BannerMapper;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.user.domain.Adminsettings;
import com.healingsam.angeljournal.user.file.dto.req.SavePrepareInfo;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@Slf4j
public class BannerService {

    private final BannerMapper bannerMapper;
    private final FileUtils fileUtils;

    // 메인배너 데이터 조회
    public BannerListRes findAllMainBanners() {

        BannerListRes response = new BannerListRes();

        List<Adminsettings> settings = bannerMapper.selectMainBanners();
        for (Adminsettings setting : settings) {
            if (setting.getAttrName().equals("master_pass")) {
                continue;
            }

            switch (Objects.requireNonNull(MainBannerDataType.fromStr(setting.getAttrName()))) {
                case MainBannerDataType.MAIN_BANNER_COUNT:
                    response.setCount(Integer.parseInt(setting.getAttrValue()));
                    break;
                case MainBannerDataType.BIG_BANNER_FILE:
                    response.setBigBannerFileName(setting.getAttrValue());
//                    response.setBigBannerFile(
//                        fileUtils.loadImageFileAsBase64("", setting.getAttrValue()));
                    break;
                case MainBannerDataType.SMALL_BANNER1_FILE:
                    response.setSmallBanner1FileName(setting.getAttrValue());
//                    response.setSmallBanner1File(
//                        fileUtils.loadImageFileAsBase64("", setting.getAttrValue()));
                    break;
                case MainBannerDataType.SMALL_BANNER2_FILE:
                    response.setSmallBanner2FileName(setting.getAttrValue());
//                    response.setSmallBanner2File(
//                        fileUtils.loadImageFileAsBase64("", setting.getAttrValue()));
                    break;
                case MainBannerDataType.BIG_BANNER_LINK:
                    response.setBigBannerUrl(setting.getAttrValue());
                    break;
                case MainBannerDataType.SMALL_BANNER1_LINK:
                    response.setSmallBanner1Url(setting.getAttrValue());
                    break;
                case MainBannerDataType.SMALL_BANNER2_LINK:
                    response.setSmallBanner2Url(setting.getAttrValue());
                    break;
            }
        }

        return response;
    }

    // 메인 배너 데이터 수정
    @Transactional
    public void modifyMainBanners(MainBannerModifyReq request) {

        List<Adminsettings> adminsettingsList = bannerMapper.selectMainBanners();

        bannerMapper.updateMainBanners(MainBannerDataType.MAIN_BANNER_COUNT.attrName,
            String.valueOf(request.getCount()));

        bannerMapper.updateMainBanners(MainBannerDataType.BIG_BANNER_LINK.attrName,
            StringProcessingUtils.getNullableValue(request.getBigBannerUrl()));

        bannerMapper.updateMainBanners(MainBannerDataType.SMALL_BANNER1_LINK.attrName,
            StringProcessingUtils.getNullableValue(request.getSmallBanner1Url()));

        bannerMapper.updateMainBanners(MainBannerDataType.SMALL_BANNER2_LINK.attrName,
            StringProcessingUtils.getNullableValue(request.getSmallBanner2Url()));

        bannerMapper.updateMainBanners(MainBannerDataType.BIG_BANNER_FILE.attrName,
            request.getBigBannerFile() == null ? null
                : request.getBigBannerFile().getOriginalFilename());

        bannerMapper.updateMainBanners(MainBannerDataType.SMALL_BANNER1_FILE.attrName,
            request.getSmallBanner1File() == null ? null
                : request.getSmallBanner1File().getOriginalFilename());

        bannerMapper.updateMainBanners(MainBannerDataType.SMALL_BANNER2_FILE.attrName,
            request.getSmallBanner2File() == null ? null
                : request.getSmallBanner2File().getOriginalFilename());

        // 파일 업데이트 시작
        if (request.getBigBannerFile() != null) {
            Adminsettings banner = adminsettingsList.stream().filter(
                    e -> e.getAttrName().equals(MainBannerDataType.BIG_BANNER_FILE.getAttrName()))
                .toList()
                .getFirst();
            updateFile(banner, request.getBigBannerFile());
        }

        if (request.getSmallBanner1File() != null) {
            Adminsettings banner = adminsettingsList.stream().filter(
                    e -> e.getAttrName().equals(MainBannerDataType.SMALL_BANNER1_FILE.getAttrName()))
                .toList()
                .getFirst();
            updateFile(banner, request.getSmallBanner1File());
        }

        if (request.getSmallBanner2File() != null) {
            Adminsettings banner = adminsettingsList.stream().filter(
                    e -> e.getAttrName().equals(MainBannerDataType.SMALL_BANNER2_FILE.getAttrName()))
                .toList()
                .getFirst();
            updateFile(banner, request.getSmallBanner2File());
        }
    }

    // 기존 파일 업데이트
    protected void updateFile(Adminsettings banner, MultipartFile file) {

        if (banner.getAttrValue() != null && !banner.getAttrValue().isEmpty()) {
            fileUtils.deleteFile("", banner.getAttrValue());
        }

        SavePrepareInfo.builder().basePath("").file(file).build();

        fileUtils.uploadFile("", file);
    }
}
