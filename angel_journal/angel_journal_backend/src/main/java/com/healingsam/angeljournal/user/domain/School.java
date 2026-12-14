package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class School {

    private Integer oid;

    private String schoolName;

    private String type;

    private String schoolSub;

    private String businessNum;

    private String zip;

    private String addr1;

    private String addr2;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    private String memo1Name;

    private String memo2Name;

    private String memo3Name;

    private String memo4Name;

    private String adminLocked;

    private String region01;

    private String region02;

    private String paidYn;

    @Schema(description = "주의 사항")
    private String caution;

    public SchoolInfoRes toDto() {
        SchoolInfoRes dto = new SchoolInfoRes();

        dto.setOid(this.oid);
        dto.setSchoolName(this.schoolName);
        dto.setType(this.type);
        dto.setSchoolSub(this.schoolSub);
        dto.setBusinessNum(this.businessNum);
        dto.setZip(this.zip);
        dto.setAddr1(this.addr1);
        dto.setAddr2(this.addr2);
        dto.setMemo1Name(this.memo1Name);
        dto.setMemo2Name(this.memo2Name);
        dto.setMemo3Name(this.memo3Name);
        dto.setMemo4Name(this.memo4Name);
        dto.setRegion01(this.region01);
        dto.setRegion02(this.region02);
        dto.setPaidYn(this.paidYn);
        dto.setCaution(this.caution);

        return dto;
    }
}