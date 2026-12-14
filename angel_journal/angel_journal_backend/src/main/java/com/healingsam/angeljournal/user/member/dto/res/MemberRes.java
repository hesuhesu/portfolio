package com.healingsam.angeljournal.user.member.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.school.enums.SchoolType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Builder.Default;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberRes {

    private Integer oid;
    private String name;
    private String mobilePhone;
    private String email;
    private Integer bang1004MemberOid;

    @Schema(description = "회원 ID (로그인 ID)")
    private String memberId;

    @Schema(description = "슈퍼관리자, 관리자, 일반회원 (S,A,M)")
    private String authLevel;

    private Integer level;

    @Schema(description = "관리자 메모")
    private String adminMemo;

    @Schema(description = "소속 학교 정보")
    @Builder.Default
    private List<SchoolInfo> schoolList = new ArrayList<>();

    @Schema(description = "JWT access token claims (본인 조회 시에만 반환)")
    private Map<String, Object> claim;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SchoolInfo {

        private Integer oid;
        private String name;
        private String businessNum;
        private SchoolType schoolType;
        @Schema(description = "유저가 현재 속한 학교급 목록")
        @Builder.Default
        private List<String> schoolSubList = new ArrayList<String>();
        @Schema(description = "실제 학교급 목록")
        @Builder.Default
        private List<String> schoolSubOriginList = new ArrayList<String>();
        private String zip;
        private String addr1;
        private String addr2;
        private String roomTel;
        private YN approvedYn;
        private YN adminYn;
        private YN adminWaitingYn;
        private List<String> adminName = new ArrayList<>();

        @Schema(hidden = true)
        @JsonIgnore
        private String sub;

        @Schema(hidden = true)
        @JsonIgnore
        private String subOrigin;

        public void setSchoolSubList() {
            if (sub != null && !sub.isBlank()) {
                this.schoolSubList = Arrays.stream(sub.split(",")).toList();
            }
            if (subOrigin != null && !subOrigin.isBlank()) {
                this.schoolSubOriginList = Arrays.stream(subOrigin.split(",")).toList();
            }
        }
    }
}
