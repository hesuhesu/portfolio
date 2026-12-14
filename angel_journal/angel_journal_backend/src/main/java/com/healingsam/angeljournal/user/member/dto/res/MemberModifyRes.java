package com.healingsam.angeljournal.user.member.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MemberModifyRes {

    private String name;
    private String mobilePhone;
    private String email;
}
