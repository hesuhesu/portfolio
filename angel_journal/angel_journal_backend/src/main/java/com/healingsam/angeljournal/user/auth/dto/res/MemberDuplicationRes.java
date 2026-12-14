package com.healingsam.angeljournal.user.auth.dto.res;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class MemberDuplicationRes {

    private String memberId;
    private Boolean isDuplicate;
}
