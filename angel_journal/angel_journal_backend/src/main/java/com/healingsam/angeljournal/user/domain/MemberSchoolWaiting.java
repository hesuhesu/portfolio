package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class MemberSchoolWaiting {

    @Schema(description = "PK")
    private int oid;
    private int schoolOid;
    private int memberOid;
    private String schoolSub;
    private String registDt;
    private String updateDt;
    private String zip;
    private String addr1;
    private String addr2;
    private String roomTel;
    private String name;
    private String schoolName;
    private String memberId;
    private List<String> schoolSubList = new ArrayList<>();
}
