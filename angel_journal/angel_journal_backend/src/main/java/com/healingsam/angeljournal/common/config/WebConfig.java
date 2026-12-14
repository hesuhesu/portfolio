package com.healingsam.angeljournal.common.config;

import com.healingsam.angeljournal.common.converter.StringToTransferTypeConverter;
import org.springframework.context.annotation.Configuration;
import org.springframework.format.FormatterRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Web MVC Configuration
 *
 * 커스텀 타입 컨버터를 등록하고 Spring MVC의 포맷팅 설정을 관리합니다.
 *
 * 역할:
 * - Query Parameter 및 Form Parameter의 타입 변환 설정
 * - Enum 타입의 동적 변환 지원
 *
 * @author Claude (Code Generation)
 * @since 2025-12-02
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final StringToTransferTypeConverter transferTypeConverter;

    /**
     * Constructor Injection으로 Converter 주입
     *
     * @param transferTypeConverter TransferType enum 컨버터
     */
    public WebConfig(StringToTransferTypeConverter transferTypeConverter) {
        this.transferTypeConverter = transferTypeConverter;
    }

    /**
     * FormatterRegistry에 커스텀 컨버터 등록
     *
     * 등록된 컨버터:
     * - StringToTransferTypeConverter: String → TransferType enum 변환
     *
     * 예시:
     * - GET /api/statistics/hospital/search?transferType=G
     *   → StringToTransferTypeConverter.convert("G")
     *   → TransferType.HOSPITALIZATION
     *
     * @param registry Spring의 포맷팅 레지스트리
     */
    @Override
    public void addFormatters(FormatterRegistry registry) {
        registry.addConverter(transferTypeConverter);
    }
}
