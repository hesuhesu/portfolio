package com.healingsam.angeljournal.user.student.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentSaveRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "학생 번호")
    private String stdNo;
}
