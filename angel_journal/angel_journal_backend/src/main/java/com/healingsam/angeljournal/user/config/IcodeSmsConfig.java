package com.healingsam.angeljournal.user.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.NestedConfigurationProperty;
import org.springframework.context.annotation.Configuration;

/**
 * icodekorea SMS Socket 서비스 설정
 * application.yml의 icode.sms 프로퍼티와 매핑
 *
 * Socket 통신 방식 사용:
 * - 서버: 211.172.232.124:9201
 * - 프로토콜: TCP Socket + JSON
 * - 인증: TOKEN 키 (user_id/user_pwd 아님)
 */
@Data
@Configuration
@ConfigurationProperties(prefix = "icode.sms")
public class IcodeSmsConfig {

    /**
     * SMS 기능 활성화 여부
     * 테스트 환경에서는 false로 설정하여 비용 절감
     */
    private boolean enabled = false;

    /**
     * Socket 서버 호스트
     * icodekorea 고정 서버: 211.172.232.124
     */
    private String socketHost = "211.172.232.124";

    /**
     * Socket 서버 포트
     * icodekorea 포트: 9201 (모든 요금제 통합)
     */
    private int socketPort = 9201;

    /**
     * icodekorea 토큰 키
     * 아이코드 기업고객페이지(http://icodekorea.com/)에서 생성된 토큰
     */
    private String token;

    /**
     * 발신번호 (icodekorea 홈페이지에 사전등록 필수)
     * 등록되지 않은 번호로 발송 시 E85 에러 발생
     */
    private String sender = "15999894";

    /**
     * Socket 연결 타임아웃 (밀리초)
     * 공식 매뉴얼 권장: 5000ms
     */
    private int socketTimeout = 5000;

    /**
     * 예전 소켓 풀용 (yml 호환만, 현재는 발송마다 연결/종료하므로 무시됨)
     */
    @NestedConfigurationProperty
    private ConnectionPoolConfig connectionPool = new ConnectionPoolConfig();

    /**
     * application.yml 바인딩 호환용 (미사용)
     */
    @Data
    public static class ConnectionPoolConfig {
        /** 미사용 */
        private int maxTotal = 10;
        /** 미사용 */
        private int maxIdle = 5;
        /** 미사용 */
        private int minIdle = 2;
        /** 미사용 */
        private boolean testOnBorrow = true;
    }
}
