package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.enums.YND;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class MemberSchool {

    @Schema(description = "PK")
    private int oid;
    private int schoolOid;
    private int memberOid;
    private String schoolSub;
    private LocalDate registDt;
    private LocalDate updateDt;
    private YN adminYn;
    private String zip;
    private String addr1;
    private String addr2;
    private String roomTel;
    private YN approvedYn;
}
