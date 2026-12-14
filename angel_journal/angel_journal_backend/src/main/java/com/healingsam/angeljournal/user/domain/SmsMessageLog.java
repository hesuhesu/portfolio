package com.healingsam.angeljournal.user.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * SMS 메시지 발송 로그
 *
 * icodekorea를 통해 발송한 모든 SMS의 발송 이력을 기록합니다.
 * 성공/실패 여부, 결과 코드, 이통사 정보 등을 추적할 수 있습니다.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SmsMessageLog {

    /**
     * 로그 OID (자동 증가)
     */
    private Integer oid;

    /**
     * 수신번호 (암호화 전 원본)
     * 형식: 01012345678 (하이픈 제거)
     */
    private String phoneNumber;

    /**
     * 발신번호 (icodekorea 사전등록 번호)
     */
    private String sender;

    /**
     * 발송 메시지 내용
     * 최대 2000 바이트
     */
    private String message;

    /**
     * LMS 제목
     * SMS일 경우 null, LMS일 경우 최대 30자
     */
    private String title;

    /**
     * 예약 발송 날짜/시간
     * 형식: yyyyMMddHHmm (예: 202511121500)
     * null이면 즉시 발송
     */
    private String sendDate;

    /**
     * icodekorea 결과 코드
     * - 00: 정상 발송
     * - 99: 인증실패, 포트오류
     * - 98: 사용기간만료
     * - 97: 잔여코인부족
     * - 96: 토큰키 사용 불가
     * - 88: 소켓모듈 사용 불가 상태
     * - 87: 발송 인증 실패
     * - 85: 등록되지 않은 발송번호
     * - 23: 데이터오류, 전송날짜오류
     * - 17: 지연으로 인한 발송대기 처리
     */
    private String resultCode;

    /**
     * 이동통신사 관리 코드
     * icodekorea에서 부여하는 코드
     */
    private String carrierCode;

    /**
     * 발송 성공 여부 (Y/N)
     */
    private Character successYn;

    /**
     * 에러 메시지
     * 발송 실패 시 상세 에러 메시지
     */
    private String errorMessage;

    /**
     * 생성 일시 (자동)
     */
    private LocalDateTime createdDt;
}
