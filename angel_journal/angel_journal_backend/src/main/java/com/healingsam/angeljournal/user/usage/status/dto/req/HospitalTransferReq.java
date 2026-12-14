package com.healingsam.angeljournal.user.usage.status.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.domain.HospitalTransfer;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class HospitalTransferReq {

    @Schema(description = "PK(수정 시 필요)")
    private Integer oid;

    @Schema(description = "diary_log oid")
    private Integer diaryLogOid;

    @Schema(description = "날짜")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String date;

    @Schema(description = "학년반")
    private String gradeClass;

    @Schema(description = "학생명")
    private String studentName;

    @Schema(description = "성별")
    private String gender;

    @Schema(description = "보호자 전화번호")
    private String guardianTel;

    @Schema(description = "담임 교사")
    private String teacher;

    @Schema(description = "주증상")
    private String symptom;


    // === 근골격계 === //
    @Schema(description = "부종 여부")
    @NotNull
    private YN muscul1Yn;

    @Schema(description = "통증 여부")
    @NotNull
    private YN muscul2Yn;

    @Schema(description = "열상 여부")
    @NotNull
    private YN muscul3Yn;

    @Schema(description = "자상 여부")
    @NotNull
    private YN muscul4Yn;

    @Schema(description = "멍 여부")
    @NotNull
    private YN muscul5Yn;

    @Schema(description = "기타 여부")
    @NotNull
    private YN muscul6Yn;

    @Schema(description = "기타 내용")
    private String muscul6Content;


    // === 순환기계 === //
    @Schema(description = "흉통 여부")
    @NotNull
    private YN circul1Yn;

    @Schema(description = "부정맥 여부")
    @NotNull
    private YN circul2Yn;

    @Schema(description = "심계항진 여부")
    @NotNull
    private YN circul3Yn;

    @Schema(description = "기타 여부")
    @NotNull
    private YN circul4Yn;

    @Schema(description = "기타 내용")
    private String circul4Content;

    // === 호흡기계 === //
    @Schema(description = "호흡곤란 여부")
    @NotNull
    private YN breath1Yn; // 호흡곤란 체크여부

    @Schema(description = "청색증 여부")
    @NotNull
    private YN breath2Yn; // 청색증 체크여부

    @Schema(description = "기타 여부")
    @NotNull
    private YN breath3Yn; // 기타 체크여부

    @Schema(description = "기타 내용")
    private String breath3Content; // 기타 내용

    // === 신경계 === //
    @Schema(description = "시력장애 여부")
    @NotNull
    private YN neural1Yn; // 시력장애 체크여부

    @Schema(description = "시력장애 내용")
    private String neural1Content; // 시력장애 내용

    @Schema(description = "청력장애 여부")
    @NotNull
    private YN neural2Yn; // 청력장애 체크여부

    @Schema(description = "청력장애 내용")
    private String neural2Content; // 청력장애 내용

    @Schema(description = "마비 여부")
    @NotNull
    private YN neural3Yn; // 마비 체크여부

    @Schema(description = "마비 내용")
    private String neural3Content; // 마비 내용

    @Schema(description = "경련 여부")
    @NotNull
    private YN neural4Yn; // 경련 체크여부


    // === 소화기계 === //
    @Schema(description = "오심 여부")
    @NotNull
    private YN digest1Yn;

    @Schema(description = "구토 여부")
    @NotNull
    private YN digest2Yn;

    @Schema(description = "토혈 여부")
    @NotNull
    private YN digest3Yn;

    @Schema(description = "복부통증 여부")
    @NotNull
    private YN digest4Yn;

    @Schema(description = "기타 여부")
    @NotNull
    private YN digest5Yn;

    @Schema(description = "기타 내용")
    private String digest5Content;


    // === 의식상태 === //
    @Schema(description = "정상 여부")
    @NotNull
    private YN conscious1Yn;

    @Schema(description = "언어반응 여부")
    @NotNull
    private YN conscious2Yn;

    @Schema(description = "통증반응 여부")
    @NotNull
    private YN conscious3Yn;

    @Schema(description = "반응없음 여부")
    @NotNull
    private YN conscious4Yn;


    // === 발생 장소 및 시간 === //
    @Schema(description = "발생 장소")
    private String occurPlace;

    @Schema(description = "최초 목격자")
    private String occurFirstWitness;

    @Schema(description = "최초 발견 시간")
    // @Pattern(regexp = RegexPatterns.HOUR_MINUTE)
    private String occurFirstFoundTime;

    @Schema(description = "보건 교사 확인 시간")
    // @Pattern(regexp = RegexPatterns.HOUR_MINUTE)
    private String occurTeacherTime;


    // === 활력징후 === //
    @Schema(description = "측정 시간")
    // @Pattern(regexp = RegexPatterns.HOUR_MINUTE)
    private String vsCheckTime;

    @Schema(description = "혈압")
    private String vsBloodPressure;

    @Schema(description = "맥박")
    private String vsPulse;

    @Schema(description = "호흡")
    private String vsBreath;

    @Schema(description = "체온")
    private String vsBodyTemperature;

    @Schema(description = "SP02")
    private String vsSp02;

    @Schema(description = "활력징후 기타")
    private String vsEtc;


    @Schema(description = "사고 개요")
    private String accidentOverview;


    // === 응급처치 === //
    @Schema(description = "응급처치 시간")
    // @Pattern(regexp = RegexPatterns.HOUR_MINUTE)
    private String treatTime;

    @Schema(description = "응급처치 내용")
    private String treatContent;


    // === 이송 방법 === //
    @Schema(description = "이송 시간")
    // @Pattern(regexp = RegexPatterns.HOUR_MINUTE)
    private String transferTime;

    @Schema(description = "이송 차량 - 구급차 여부")
    private YN transferCar1Yn;

    @Schema(description = "이송 차량 - 일반 차량 여부")
    private YN transferCar2Yn;

    @Schema(description = "이송 차량 - 기타 여부")
    private YN transferCar3Yn;

    @Schema(description = "이송 차량 - 기타 내용")
    private String transferCar3Content;


    // === 이송자 === //
    @Schema(description = "119대원 여부")
    @NotNull
    private YN transferPerson1Yn;

    @Schema(description = "보건교사 여부")
    @NotNull
    private YN transferPerson2Yn;

    @Schema(description = "담임 여부")
    @NotNull
    private YN transferPerson3Yn;

    @Schema(description = "학부모 여부")
    @NotNull
    private YN transferPerson4Yn;

    @Schema(description = "기타 여부")
    @NotNull
    private YN transferPerson5Yn;

    @Schema(description = "기타 내용")
    private String transferPerson5Content;

    @Schema(description = "이송 병원")
    private String transferHospital;

    public void emptyStringToNull() {

        if (StringProcessingUtils.isBlankOrNull(date)) date = null;
        if (StringProcessingUtils.isBlankOrNull(gradeClass)) gradeClass = null;
        if (StringProcessingUtils.isBlankOrNull(studentName)) studentName = null;
        if (StringProcessingUtils.isBlankOrNull(gender)) gender = null;
        if (StringProcessingUtils.isBlankOrNull(guardianTel)) guardianTel = null;
        if (StringProcessingUtils.isBlankOrNull(teacher)) teacher = null;
        if (StringProcessingUtils.isBlankOrNull(symptom)) symptom = null;

        if (StringProcessingUtils.isBlankOrNull(muscul6Content)) muscul6Content = null;
        if (StringProcessingUtils.isBlankOrNull(circul4Content)) circul4Content = null;
        if (StringProcessingUtils.isBlankOrNull(breath3Content)) breath3Content = null;

        if (StringProcessingUtils.isBlankOrNull(neural1Content)) neural1Content = null;
        if (StringProcessingUtils.isBlankOrNull(neural2Content)) neural2Content = null;
        if (StringProcessingUtils.isBlankOrNull(neural3Content)) neural3Content = null;

        if (StringProcessingUtils.isBlankOrNull(digest5Content)) digest5Content = null;

        if (StringProcessingUtils.isBlankOrNull(occurPlace)) occurPlace = null;
        if (StringProcessingUtils.isBlankOrNull(occurFirstWitness)) occurFirstWitness = null;
        if (StringProcessingUtils.isBlankOrNull(occurFirstFoundTime)) occurFirstFoundTime = null;
        if (StringProcessingUtils.isBlankOrNull(occurTeacherTime)) occurTeacherTime = null;

        if (StringProcessingUtils.isBlankOrNull(vsCheckTime)) vsCheckTime = null;
        if (StringProcessingUtils.isBlankOrNull(vsBloodPressure)) vsBloodPressure = null;
        if (StringProcessingUtils.isBlankOrNull(vsPulse)) vsPulse = null;
        if (StringProcessingUtils.isBlankOrNull(vsBreath)) vsBreath = null;
        if (StringProcessingUtils.isBlankOrNull(vsBodyTemperature)) vsBodyTemperature = null;
        if (StringProcessingUtils.isBlankOrNull(vsSp02)) vsSp02 = null;
        if (StringProcessingUtils.isBlankOrNull(vsEtc)) vsEtc = null;

        if (StringProcessingUtils.isBlankOrNull(accidentOverview)) accidentOverview = null;

        if (StringProcessingUtils.isBlankOrNull(treatTime)) treatTime = null;
        if (StringProcessingUtils.isBlankOrNull(treatContent)) treatContent = null;

        if (StringProcessingUtils.isBlankOrNull(transferTime)) transferTime = null;
        if (StringProcessingUtils.isBlankOrNull(transferCar3Content)) transferCar3Content = null;

        if (StringProcessingUtils.isBlankOrNull(transferPerson5Content)) transferPerson5Content = null;
        if (StringProcessingUtils.isBlankOrNull(transferHospital)) transferHospital = null;
    }


    /**
     * DTO → Entity
     */
    public HospitalTransfer toEntity() {
        HospitalTransfer entity = new HospitalTransfer();
        entity.setOid(this.oid);
        entity.setDiaryLogOid(this.diaryLogOid);
        entity.setDate(this.date);
        entity.setGradeClass(this.gradeClass);
        entity.setStudentName(this.studentName);
        entity.setGender(this.gender);
        entity.setGuardianTel(this.guardianTel);
        entity.setTeacher(this.teacher);
        entity.setSymptom(this.symptom);
        entity.setMuscul1Yn(this.muscul1Yn);
        entity.setMuscul2Yn(this.muscul2Yn);
        entity.setMuscul3Yn(this.muscul3Yn);
        entity.setMuscul4Yn(this.muscul4Yn);
        entity.setMuscul5Yn(this.muscul5Yn);
        entity.setMuscul6Yn(this.muscul6Yn);
        entity.setMuscul6Content(this.muscul6Content);
        entity.setCircul1Yn(this.circul1Yn);
        entity.setCircul2Yn(this.circul2Yn);
        entity.setCircul3Yn(this.circul3Yn);
        entity.setCircul4Yn(this.circul4Yn);
        entity.setCircul4Content(this.circul4Content);
        entity.setBreath1Yn(this.breath1Yn);
        entity.setBreath2Yn(this.breath2Yn);
        entity.setBreath3Yn(this.breath3Yn);
        entity.setBreath3Content(this.breath3Content);
        entity.setNeural1Yn(this.neural1Yn);
        entity.setNeural1Content(this.neural1Content);
        entity.setNeural2Yn(this.neural2Yn);
        entity.setNeural2Content(this.neural2Content);
        entity.setNeural3Yn(this.neural3Yn);
        entity.setNeural3Content(this.neural3Content);
        entity.setNeural4Yn(this.neural4Yn);
        entity.setDigest1Yn(this.digest1Yn);
        entity.setDigest2Yn(this.digest2Yn);
        entity.setDigest3Yn(this.digest3Yn);
        entity.setDigest4Yn(this.digest4Yn);
        entity.setDigest5Yn(this.digest5Yn);
        entity.setDigest5Content(this.digest5Content);
        entity.setConscious1Yn(this.conscious1Yn);
        entity.setConscious2Yn(this.conscious2Yn);
        entity.setConscious3Yn(this.conscious3Yn);
        entity.setConscious4Yn(this.conscious4Yn);
        entity.setOccurPlace(this.occurPlace);
        entity.setOccurFirstWitness(this.occurFirstWitness);
        entity.setOccurFirstFoundTime(this.occurFirstFoundTime);
        entity.setOccurTeacherTime(this.occurTeacherTime);
        entity.setVsCheckTime(this.vsCheckTime);
        entity.setVsBloodPressure(this.vsBloodPressure);
        entity.setVsPulse(this.vsPulse);
        entity.setVsBreath(this.vsBreath);
        entity.setVsBodyTemperature(this.vsBodyTemperature);
        entity.setVsSp02(this.vsSp02);
        entity.setVsEtc(this.vsEtc);
        entity.setAccidentOverview(this.accidentOverview);
        entity.setTreatTime(this.treatTime);
        entity.setTreatContent(this.treatContent);
        entity.setTransferTime(this.transferTime);
        entity.setTransferCar1Yn(this.transferCar1Yn);
        entity.setTransferCar2Yn(this.transferCar2Yn);
        entity.setTransferCar3Yn(this.transferCar3Yn);
        entity.setTransferCar3Content(this.transferCar3Content);
        entity.setTransferPerson1Yn(this.transferPerson1Yn);
        entity.setTransferPerson2Yn(this.transferPerson2Yn);
        entity.setTransferPerson3Yn(this.transferPerson3Yn);
        entity.setTransferPerson4Yn(this.transferPerson4Yn);
        entity.setTransferPerson5Yn(this.transferPerson5Yn);
        entity.setTransferPerson5Content(this.transferPerson5Content);
        entity.setTransferHospital(this.transferHospital);
        return entity;
    }


}
