package com.hanahearing.customer;

import com.hanahearing.domain.Audiogram;
import com.hanahearing.domain.User;

import java.time.LocalDate;
import java.util.List;

/**
 * 오디오그램 API 테스트용 헬퍼 클래스
 *
 * testuserSTORE 계정과 관련된 테스트 데이터 및 유틸리티 제공
 */
public class AudiogramApiTestHelper {

    // testuserSTORE 계정 정보
    public static final class TestUser {
        public static final String LOGIN_ID = "testuserSTORE";
        public static final Integer USER_ID = 15;
        public static final String NAME = "테스트2";
        public static final String EMAIL = "test3@example.com";
        public static final String MOBILE_PHONE = "010-1234-5678";
        public static final String ROLE = "2"; // 가맹점주
        public static final String STATUS = "A"; // 승인완료

        /** 통합 테스트 로그인 API용 비밀번호 ({@link com.hanahearing.testsupport.IntegrationTestAuthSupport}) */
        public static final String INTEGRATION_TEST_PASSWORD = "1234";

        public static User createUserEntity() {
            return User.builder()
                    .userId(USER_ID)
                    .loginId(LOGIN_ID)
                    .name(NAME)
                    .email(EMAIL)
                    .mobilePhone(MOBILE_PHONE)
                    .role(ROLE)
                    .status(STATUS)
                    .build();
        }
    }

    // 테스트용 토큰들
    public static final class TestTokens {
        // 잘못된 토큰 (서명이 유효하지 않음)
        public static final String INVALID_TOKEN = "eyJhbGciOiJSUzI1NiJ9.INVALID_PAYLOAD.INVALID_SIGNATURE";

        // 만료된 토큰 (과거 시간으로 설정)
        public static final String EXPIRED_TOKEN = "eyJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL2lkZW50aXR5dG9vbGtpdC5nb29nbGVhcGlzLmNvbS9nb29nbGUuaWRlbnRpdHkuaWRlbnRpdHl0b29sa2l0LnYxLklkZW50aXR5VG9vbGtpdCIsImNsYWltcyI6eyJsb2dpbklkIjoidGVzdHVzZXJTVE9SRSIsInJvbGUiOiIyIiwibW9iaWxlUGhvbmUiOiIwMTAtMTIzNC01Njc4IiwibmFtZSI6Iu2FjOyKpO2KuDIiLCJ1c2VySWQiOjE1LCJlbWFpbCI6InRlc3QzQGV4YW1wbGUuY29tIiwic3RhdHVzIjoiQSJ9LCJleHAiOjE2NTIwNTMzMDAsImlhdCI6MTY1MjA1MTUwMCwiaXNzIjoxNSwic3ViIjoxNSwidWlkIjoxNX0.EXPIRED_SIGNATURE";

        // 다른 사용자 토큰 (권한 테스트용)
        public static final String OTHER_USER_TOKEN = "eyJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL2lkZW50aXR5dG9vbGtpdC5nb29nbGVhcGlzLmNvbS9nb29nbGUuaWRlbnRpdHkuaWRlbnRpdHl0b29sa2l0LnYxLklkZW50aXR5VG9vbGtpdCIsImNsYWltcyI6eyJsb2dpbklkIjoidGVzdHVzZXJPVEhFUiIsInJvbGUiOiIzIiwibW9iaWxlUGhvbmUiOiIwMTAtOTk5OS05OTk5IiwibmFtZSI6Iu2FjOyKpOqzoOqwnSIsInVzZXJJZCI6OTksImVtYWlsIjoidGVzdG90aGVyQGV4YW1wbGUuY29tIiwic3RhdHVzIjoiQSJ9LCJleHAiOjE3NTIwNTMzMDAsImlhdCI6MTc1MjA1MTUwMCwiaXNzIjo5OSwic3ViIjo5OSwidWlkIjo5OX0.OTHER_USER_SIGNATURE";
    }

    // 테스트용 고객 ID들
    public static final class TestCustomers {
        // testuserSTORE가 접근 가능한 고객 ID (HTTP 로그에서 확인)
        public static final Long VALID_CUSTOMER_ID = 6L;

        // testuserSTORE가 접근 불가능한 고객 ID
        public static final Long UNAUTHORIZED_CUSTOMER_ID = 999L;

        // 존재하지 않는 고객 ID
        public static final Long NON_EXISTENT_CUSTOMER_ID = 99999L;
    }

    // 오디오그램 테스트 데이터 생성기
    public static final class AudiogramFixtures {

        /**
         * 기본적인 유효한 오디오그램 데이터
         */
        public static Audiogram createBasicAudiogram() {
            return Audiogram.builder()
                    .inspectDt(LocalDate.now())
                    .remark("기본 테스트용 오디오그램")
                    .rSrt(25.0)
                    .lSrt(30.0)
                    .rMcl(85.0)
                    .lMcl(90.0)
                    .rClick("10,20,30,40,50,60,70,80,90,100,110")
                    .lClick("15,25,35,45,55,65,75,85,95,105,115")
                    .build();
        }

        /**
         * 모든 필드가 채워진 완전한 오디오그램 데이터
         */
        public static Audiogram createCompleteAudiogram() {
            return Audiogram.builder()
                    .inspectDt(LocalDate.now().minusDays(7))
                    .remark("완전한 검사 결과 - 양측 중등도 난청 소견")

                    // 우측 참고사항
                    .rSrt(25.0)
                    .rMcl(85.0)
                    .rUcl(100.0)
                    .rWrsSpeechLv(65.0)
                    .rWrsSpeechScore(88.0)
                    .rWrsNoiseLv(55.0)
                    .rWrsNoiseScore(76.0)
                    .rSrs(82.0)
                    .rSrsNoiseLv(50.0)
                    .rSrsNoiseScore(70.0)

                    // 좌측 참고사항
                    .lSrt(30.0)
                    .lMcl(90.0)
                    .lUcl(105.0)
                    .lWrsSpeechLv(70.0)
                    .lWrsSpeechScore(85.0)
                    .lWrsNoiseLv(60.0)
                    .lWrsNoiseScore(73.0)
                    .lSrs(80.0)
                    .lSrsNoiseLv(55.0)
                    .lSrsNoiseScore(68.0)

                    // 우측 그래프 데이터
                    .rClick("10,20,30,40,50,60,70,80,90,100,110")
                    .rShiftClick("5,15,25,35,45,55,65,75,85,95,105")
                    .rUclClick("95,100,105,110,115,120,125,130,135,140,145")
                    .rClickMasking("15,25,35,45,55,65,75,85,95,105,115")
                    .rShiftClickMasking("10,20,30,40,50,60,70,80,90,100,110")
                    .rUclClickMasking("100,105,110,115,120,125,130,135,140,145,150")
                    .rFf("20,30,40,50,60,70,80,90,100,110,120")

                    // 좌측 그래프 데이터
                    .lClick("15,25,35,45,55,65,75,85,95,105,115")
                    .lShiftClick("10,20,30,40,50,60,70,80,90,100,110")
                    .lUclClick("100,105,110,115,120,125,130,135,140,145,150")
                    .lClickMasking("20,30,40,50,60,70,80,90,100,110,120")
                    .lShiftClickMasking("15,25,35,45,55,65,75,85,95,105,115")
                    .lUclClickMasking("105,110,115,120,125,130,135,140,145,150,155")
                    .lFf("25,35,45,55,65,75,85,95,105,115,125")
                    .build();
        }

        /**
         * 최소한의 데이터만 있는 오디오그램
         */
        public static Audiogram createMinimalAudiogram() {
            return Audiogram.builder()
                    .inspectDt(LocalDate.now())
                    .remark("최소 데이터 테스트")
                    .build();
        }

        /**
         * 경계값 테스트용 오디오그램
         */
        public static Audiogram createBoundaryAudiogram() {
            return Audiogram.builder()
                    .inspectDt(LocalDate.now())
                    .remark("경계값 테스트 - 극값 및 경계 조건")
                    .rSrt(0.0)      // 최소값
                    .lSrt(120.0)    // 최대값
                    .rUcl(999.9)    // 극값
                    .lUcl(-10.0)    // 음수값
                    .rMcl(0.0)
                    .lMcl(150.0)
                    .rClick("-10,0,10,20,30,40,50,60,70,80,90")     // 음수 포함
                    .lClick("120,130,140,150,160,170,180,190,200,210,220") // 큰 값
                    .build();
        }

        /**
         * 특수 문자가 포함된 그래프 데이터 테스트용
         */
        public static Audiogram createSpecialCharacterAudiogram() {
            return Audiogram.builder()
                    .inspectDt(LocalDate.now())
                    .remark("특수문자 정리 테스트")
                    .rClick("10,20,abc,30,40,!@#,50,60,70,80,90")         // cleanupGraphData 테스트
                    .lShiftClick("15,25,def,35,45,$%^,55,65,75,85,95")   // 문자 및 특수문자 포함
                    .rUclClick(",,,,,,,,,,")                              // 빈 값들
                    .lClickMasking("1a2,3b4,5c6,7d8,9e0,1f2,3g4,5h6,7i8,9j0,1k2") // 숫자와 문자 혼합
                    .build();
        }

        /**
         * 과거/미래 날짜 테스트용 오디오그램들
         */
        public static List<Audiogram> createDateTestAudiograms() {
            return List.of(
                    // 과거 날짜
                    Audiogram.builder()
                            .inspectDt(LocalDate.now().minusYears(1))
                            .remark("1년 전 검사 결과")
                            .rSrt(20.0)
                            .lSrt(25.0)
                            .build(),

                    // 현재 날짜
                    Audiogram.builder()
                            .inspectDt(LocalDate.now())
                            .remark("오늘 검사 결과")
                            .rSrt(30.0)
                            .lSrt(35.0)
                            .build(),

                    // 미래 날짜 (예약 검사?)
                    Audiogram.builder()
                            .inspectDt(LocalDate.now().plusDays(7))
                            .remark("예약된 검사")
                            .rSrt(25.0)
                            .lSrt(30.0)
                            .build()
            );
        }

        /**
         * 대용량 데이터 테스트용 오디오그램
         */
        public static Audiogram createLargeDataAudiogram() {
            return Audiogram.builder()
                    .inspectDt(LocalDate.now())
                    .remark("대용량 비고 테스트 ".repeat(500)) // 약 10,000자
                    .rSrt(25.0)
                    .lSrt(30.0)
                    .rClick("10,20,30,40,50,60,70,80,90,100,110")
                    .lClick("15,25,35,45,55,65,75,85,95,105,115")
                    .build();
        }
    }

    // API 경로 상수
    public static final class ApiPaths {
        public static final String AUDIOGRAM_DEFAULT = "/api/customer/{customerId}/audiogram/default";
        public static final String AUDIOGRAM_LIST = "/api/customer/{customerId}/audiograms";
        public static final String AUDIOGRAM_SAVE = "/api/customer/{customerId}/audiogram";
        public static final String AUDIOGRAM_UPDATE = "/api/customer/{customerId}/audiogram/{audiogramId}";
    }

    // HTTP 헤더 상수
    public static final class Headers {
        public static final String AUTHORIZATION = "Authorization";
        public static final String BEARER_PREFIX = "Bearer ";

        public static String createAuthHeader(String token) {
            return BEARER_PREFIX + token;
        }
    }

    // 테스트 결과 검증용 상수
    public static final class ResponseFields {
        public static final String RESULT = "$.result";
        public static final String CODE = "$.code";
    }
}
