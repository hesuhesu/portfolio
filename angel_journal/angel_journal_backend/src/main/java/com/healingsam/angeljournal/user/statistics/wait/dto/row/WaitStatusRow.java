package com.healingsam.angeljournal.user.statistics.wait.dto.row;

import com.healingsam.angeljournal.user.statistics.wait.enums.WaitStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 대기 현황 Row (DB 조회 결과 매핑)
 *
 * medical_survey 테이블과 student/worker 테이블 JOIN 결과 (UNION ALL)
 * 학생 + 교직원 조회
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WaitStatusRow {

    private Long oid;               // medical_survey.oid
    private String waitDate;        // YYYY.MM.DD 포맷 (ms.regist_dt 기반)
    private String grade;           // 학년 (문자열: s.grade, worker는 NULL)
    private String classNum;        // 반 (s.class, worker는 NULL)
    private String studentNumber;   // 학번 (s.std_no, worker는 NULL)
    private String studentName;     // 이름 (s.name 또는 w.name)
    private String gender;          // 성별 (M/F, s.gender 또는 w.gender)
    private String tocareYn;        // 요보호 여부 (Y/N, s.tocare_yn 또는 w.tocare_yn)
    private String specialYn;       // 특수 여부 (Y/N, s.special_yn, worker는 NULL)
    private String status;          // 진료상태 (0:대기, 1:진료중, 2:완료, ms.state)
    private String patientType;     // 대상 타입 (S:학생, W:교직원)
}
