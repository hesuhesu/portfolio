package com.healingsam.angeljournal.owner.adminsettings.banner.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MainBannerDataType {

    MAIN_BANNER_COUNT("banner_count", "메인배너 단수"),
    BIG_BANNER_FILE("banner1_fname", "큰 메인배너 파일명"),
    BIG_BANNER_LINK("banner1_link", "큰 메인배너 링크"),
    SMALL_BANNER1_FILE("banner2_1_fname", "작은 메인배너1 파일명"),
    SMALL_BANNER1_LINK("banner2_1_link", "작은 메인배너1 링크"),
    SMALL_BANNER2_FILE("banner2_2_fname", "작은 메인배너2 파일명"),
    SMALL_BANNER2_LINK("banner2_2_link", "작은 메인배너2 링크");

    public final String attrName;
    public final String description;

    public static MainBannerDataType fromStr(String label) {
        for (MainBannerDataType s : values()) {
            if (s.attrName.equals(label)) {
                return s;
            }
        }

        return null;
    }
}
