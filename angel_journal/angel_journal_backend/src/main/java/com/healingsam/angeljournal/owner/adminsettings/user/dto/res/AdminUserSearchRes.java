package com.healingsam.angeljournal.owner.adminsettings.user.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원 검색 결과")
public class AdminUserSearchRes {

    @Schema(description = "회원 OID", example = "456")
    private Integer memberOid;

    @Schema(description = "아이디", example = "test01")
    private String memberId;

    @Schema(description = "이름", example = "홍길동")
    private String memberName;

    @Schema(description = "학교명", example = "서울초등학교")
    private String schoolName;

    @Schema(description = "사업자번호", example = "123-45-67890")
    private String businessNum;

    @Schema(description = "지역 (시/도)", example = "서울")
    private String region01;

    @Schema(description = "천사방 레벨", example = "5")
    private Integer level;

    @Schema(description = "핸드폰", example = "010-1234-5678")
    private String tel;

    @Schema(description = "로그인 횟수", example = "45")
    private Integer loginCnt;

    @Schema(description = "사용자 등록일 (YYYYMMDD)", example = "20250115")
    private String registDt;

    @Schema(description = "접속상태 (접속중 또는 최종 활동일 YYYYMMDD)", example = "접속중")
    private String loginStatus;

    @Schema(description = "최종 활동일 (lastview_dt, YYYYMMDD)", example = "20240312")
    private String loginDt;

    @Schema(description = "사용여부 (A=사용중, D=사용해지)", example = "A")
    private String dbsts;

    @Schema(description = "탈퇴/해지 사유 (quit_feedback.feedback, 최신 1건)")
    private String quitFeedback;

    @Schema(description = "해지일자 (quit_feedback.regist_dt, 최신 1건, yyyy-MM-dd HH:mm:ss)")
    private String quitFeedbackRegistDt;

    @Schema(description = "관리자메모", example = "우수 회원")
    private String adminMemo;

    @Schema(description = "이메일", example = "test@example.com")
    private String email;

    @Schema(description = "권한 (대표 학교 기준, 관리자 여부)", example = "Y")
    private String adminYn;

    @Schema(description = "소속 학교 목록 (승인된 학교만)")
    private List<AdminUserSchoolRes> schoolList;

    @Schema(description = "천사방 PK")
    private Integer bang1004MemberOid;

    @Schema(description = "사용중인 메뉴 정보")
    private MenuInfoRes menuInfo;

    @Schema(hidden = true)
    @JsonIgnore
    private String usingMenu;

}
