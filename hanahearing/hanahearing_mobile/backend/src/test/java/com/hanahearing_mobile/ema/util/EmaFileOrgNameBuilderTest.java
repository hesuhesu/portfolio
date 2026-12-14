package com.hanahearing_mobile.ema.util;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;

class EmaFileOrgNameBuilderTest {

    @Test
    void build_practiceFileName() {
        String name = EmaFileOrgNameBuilder.build(
                true,
                LocalDateTime.of(2026, 6, 25, 14, 30, 45),
                "강남센터",
                "홍길동",
                ".wav");

        assertThat(name).isEqualTo("test_20260625143045_강남센터_홍길동.wav");
    }

    @Test
    void build_liveFileName_sanitizesUnsafeCharacters() {
        String name = EmaFileOrgNameBuilder.build(
                false,
                LocalDateTime.of(2026, 6, 25, 9, 5, 1),
                "서울/본점",
                "김 철 수",
                "webm");

        assertThat(name).isEqualTo("live_20260625090501_서울_본점_김_철_수.webm");
    }

    @Test
    void build_commentRecordFileName() {
        String name = EmaFileOrgNameBuilder.build(
                false,
                LocalDateTime.of(2026, 6, 30, 16, 25, 51),
                "강남센터",
                "정우준",
                ".m4a",
                "EMA_COMMENT_RECORD");

        assertThat(name).isEqualTo("live_20260630162551_강남센터_정우준_comment.m4a");
    }
}
