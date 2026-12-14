package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.common.enums.YN;
import java.lang.String;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import lombok.NoArgsConstructor;

/**
 * 병원이송 파일 내용 (hospital_transfer)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HospitalTransfer {

    private Integer oid; // PK

    private String date; // 날짜

    private Integer diaryLogOid; // diary_log oid

    private String gradeClass; // 학년반
    private String studentName; // 학생명
    private String gender; // 성별
    private String guardianTel; // 보호자 전화번호
    private String teacher; // 담임 교사

    private String symptom; // 주증상

    // 환자상태 - 근골격계
    private YN muscul1Yn; // 부종 체크여부
    private YN muscul2Yn; // 통증 체크여부
    private YN muscul3Yn; // 열상 체크여부
    private YN muscul4Yn; // 자상 체크여부
    private YN muscul5Yn; // 멍 체크여부
    private YN muscul6Yn; // 기타 체크여부
    private String muscul6Content; // 기타 내용

    // 환자상태 - 순환기계
    private YN circul1Yn; // 흉통 체크여부
    private YN circul2Yn; // 부정맥 체크여부
    private YN circul3Yn; // 심계항진 체크여부
    private YN circul4Yn; // 기타 체크여부
    private String circul4Content; // 기타 내용

    // 환자상태 - 호흡기계
    private YN breath1Yn; // 호흡곤란 체크여부
    private YN breath2Yn; // 청색증 체크여부
    private YN breath3Yn; // 기타 체크여부
    private String breath3Content; // 기타 내용

    // 환자상태 - 신경계
    private YN neural1Yn; // 시력장애 체크여부
    private String neural1Content; // 시력장애 내용
    private YN neural2Yn; // 청력장애 체크여부
    private String neural2Content; // 청력장애 내용
    private YN neural3Yn; // 마비 체크여부
    private String neural3Content; // 마비 내용
    private YN neural4Yn; // 경련 체크여부

    // 환자상태 - 소화기계
    private YN digest1Yn; // 오심 체크여부
    private YN digest2Yn; // 구토 체크여부
    private YN digest3Yn; // 토혈 체크여부
    private YN digest4Yn; // 복부통증 체크여부
    private YN digest5Yn; // 기타 체크여부
    private String digest5Content; // 기타 내용

    // 환자상태 - 의식상태
    private YN conscious1Yn; // 정상 체크여부
    private YN conscious2Yn; // 언어반응 체크여부
    private YN conscious3Yn; // 통증반응 체크여부
    private YN conscious4Yn; // 반응없음 체크여부

    // 발생 장소 및 시간
    private String occurPlace; // 발생 장소
    private String occurFirstWitness; // 최초 목격자
    private String occurFirstFoundTime; // 최초 발견 시간
    private String occurTeacherTime; // 보건 교사 확인 시간

    // 활력징후
    private String vsCheckTime; // 측정 시간
    private String vsBloodPressure; // 혈압
    private String vsPulse; // 맥박
    private String vsBreath; // 호흡
    private String vsBodyTemperature; // 체온
    private String vsSp02; // SP02
    private String vsEtc; // 기타

    private String accidentOverview; // 사고 개요

    // 응급처치
    private String treatTime; // 시간
    private String treatContent; // 내용

    // 이송 방법
    private String transferTime; // 이송 시간
    private YN transferCar1Yn; // 이송 차량 - 구급차
    private YN transferCar2Yn; // 이송 차량 - 일반차량
    private YN transferCar3Yn; // 이송 차량 - 기타
    private String transferCar3Content; // 기타 내용

    private YN transferPerson1Yn; // 이송자 - 119대원
    private YN transferPerson2Yn; // 이송자 - 보건교사
    private YN transferPerson3Yn; // 이송자 - 담임
    private YN transferPerson4Yn; // 이송자 - 학부모
    private YN transferPerson5Yn; // 이송자 - 기타
    private String transferPerson5Content; // 기타 내용

    private String transferHospital; // 이송 병원

    private Integer registMemoid; // 작성자 member oid
    private Integer updateMemoid; // 수정자 member oid

    private LocalDateTime registDt; // 생성 일시
    private LocalDateTime updateDt; // 수정 일시
}
