package com.healingsam.angeljournal.user.domain;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HealthConsultationCard {

    private Integer oid;                     // PK
    private Integer diaryLogOid;             // diary_log oid
    private String studentName;              // 학생명
    private String gradeClass;               // 학년반
    private String studentNumber;            // 학생 번호
    private Integer number;                   // 카드 번호(상단)
    private String gender;                   // 성별
    private String guardian1Name;            // 보호자1 성명
    private String guardian1Tel;             // 보호자1 연락처
    private String guardian2Name;            // 보호자2 성명
    private String guardian2Tel;             // 보호자2 연락처
    private String hospitalName;             // 진료 의료기관 - 병원명
    private String hospitalDepartment;       // 진료 의료기관 - 해당과
    private String treatment;                // 치료 내용
    private String healthMemo;              // 현재 건강상태
    private String caution;                  // 주의사항
    private String diseaseName;              // 병명
    private String diseaseHistory;           // 병력
    private String memo;                     // 비고
    private Integer registMemoid;           // 생성자 member oid
    private Integer updateMemoid;           // 수정자 member oid
    private LocalDateTime registDt;                     // 생성 일시
    private LocalDateTime updateDt;                     // 수정 일시

    private String consult1Date;         // 상담 내용 1행 날짜
    private String consult1Content;             // 상담 내용 1행 내용
    private String consult1Memo;                // 상담 내용 1행 비고

    private String consult2Date;
    private String consult2Content;
    private String consult2Memo;

    private String consult3Date;
    private String consult3Content;
    private String consult3Memo;

    private String consult4Date;
    private String consult4Content;
    private String consult4Memo;

    private String consult5Date;
    private String consult5Content;
    private String consult5Memo;

    private String consult6Date;
    private String consult6Content;
    private String consult6Memo;

    private String consult7Date;
    private String consult7Content;
    private String consult7Memo;

    private String consult8Date;
    private String consult8Content;
    private String consult8Memo;

    private String consult9Date;
    private String consult9Content;
    private String consult9Memo;

    private String consult10Date;
    private String consult10Content;
    private String consult10Memo;

    private String consult11Date;
    private String consult11Content;
    private String consult11Memo;

    private String consult12Date;
    private String consult12Content;
    private String consult12Memo;

    private String consult13Date;
    private String consult13Content;
    private String consult13Memo;

    private String consult14Date;
    private String consult14Content;
    private String consult14Memo;

    private Integer lastDiaryLogOid;

    private String extendData;

    private List<ExtendInfo> extendList = new ArrayList<>();

    // 응답 시 consult15Date/consult15Content/consult15Memo 처럼 동적 키를 평탄화하여 내보내기 위함
    private Map<String, Object> dynamicFields = new HashMap<>();

    @JsonAnyGetter
    public Map<String, Object> getDynamicFields() {
        return dynamicFields;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ExtendInfo {

        private String consultDate;
        private String consultContent;
        private String consultMemo;
    }
}
