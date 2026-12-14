package com.healingsam.angeljournal.user.member.school.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BelongWithRes {

    private int schoolOid;
    private int count;
}
