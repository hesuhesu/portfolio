package com.hanahearing.customer;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

/**
 * 간단한 Spring Boot 컨텍스트 로딩 테스트
 */
@SpringBootTest
@ActiveProfiles("test")
class SimpleAudiogramTest {

    @Test
    void contextLoads() {
        // Spring 컨텍스트가 정상적으로 로드되는지 확인
        System.out.println("✅ Spring Boot 컨텍스트 로드 성공!");
    }
}
