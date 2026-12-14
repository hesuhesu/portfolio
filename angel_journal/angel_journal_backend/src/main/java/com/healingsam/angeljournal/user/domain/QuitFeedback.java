package com.healingsam.angeljournal.user.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class QuitFeedback {

    private Integer oid;
    private Integer bang1004MemberOid;
    private String feedback;
    private LocalDateTime registDt;
    private LocalDateTime updateDt;
}
