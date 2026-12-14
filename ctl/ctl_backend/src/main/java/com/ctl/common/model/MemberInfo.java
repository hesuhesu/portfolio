package com.ctl.common.model;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberInfo {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private LocalDate joinDate;
    private Long positionId;
    private Long departmentId;
}
