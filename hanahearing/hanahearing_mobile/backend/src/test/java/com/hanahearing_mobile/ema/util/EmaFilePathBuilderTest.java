package com.hanahearing_mobile.ema.util;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDate;
import org.junit.jupiter.api.Test;

class EmaFilePathBuilderTest {

    @Test
    void buildDirectoryUrl_usesDateCenterAndSequence() {
        String url = EmaFilePathBuilder.buildDirectoryUrl(
                LocalDate.of(2026, 6, 30),
                "강남센터",
                3);

        assertThat(url).isEqualTo("/ema/20260630/강남센터/3/");
    }

    @Test
    void buildDirectoryUrl_sanitizesCenterName() {
        String url = EmaFilePathBuilder.buildDirectoryUrl(
                LocalDate.of(2026, 6, 30),
                "서울/본점",
                0);

        assertThat(url).isEqualTo("/ema/20260630/서울_본점/0/");
    }

    @Test
    void toFileKey_stripsExtension() {
        assertThat(EmaFilePathBuilder.toFileKey("live_20260630162259_가맹점_고객.wav"))
                .isEqualTo("live_20260630162259_가맹점_고객");
    }
}
