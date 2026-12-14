package com.healingsam.angeljournal.user.domain;

import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicineRequest {

    private Integer oid;

    private Integer memberOid;

    private String company;

    private String name;

    private String packageUnit;

    private Integer state;

    private String note;

    private String link;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;
}
