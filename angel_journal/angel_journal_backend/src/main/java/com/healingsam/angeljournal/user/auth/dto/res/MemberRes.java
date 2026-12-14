package com.healingsam.angeljournal.user.auth.dto.res;

import com.healingsam.angeljournal.user.domain.Member;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberRes {

    private Integer oid;
    private String memberId;
    private Integer schoolOid;
    private String job;
    private String tel;
    private Integer level;
    private String email;

    public MemberRes(Member member) {
        this.oid = member.getOid();
        this.memberId = member.getMemberId();
        this.schoolOid = member.getSchoolOid();
        this.job = member.getJob();
        this.tel = member.getTel();
        this.level = member.getLevel();
        this.email = member.getEmail();
    }
}
