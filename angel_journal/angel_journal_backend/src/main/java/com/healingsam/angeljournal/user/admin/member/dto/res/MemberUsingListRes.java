package com.healingsam.angeljournal.user.admin.member.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberUsingListRes {

    private Integer schoolOid;
    private String schoolName;

    @Schema(description = "일지 사용자 목록")
    @Builder.Default
    private List<MemberInfo> memberList = new ArrayList<>();

    @Schema(description = "사용 대기자 목록")
    @Builder.Default
    private List<WaitingMemberInfo> waitingList = new ArrayList<>();

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MemberInfo {

        private Integer oid;
        private String name;
        private YN adminYn;
        private String id;
        private String roomTel;
        private Integer bang1004MemberOid;

        @JsonIgnore
        private Integer memberOid;

    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class WaitingMemberInfo {

        private Integer oid;
        private String id;
        private String name;
        private Integer bang1004MemberOid;

        @JsonIgnore
        private Integer memberOid;


        @JsonIgnore
        private YN adminYn;
    }
}
