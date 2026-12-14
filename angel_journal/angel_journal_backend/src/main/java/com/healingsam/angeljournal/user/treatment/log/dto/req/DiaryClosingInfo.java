package com.healingsam.angeljournal.user.treatment.log.dto.req;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DiaryClosingInfo {

    private Integer schoolOid;
    private String year;
    private String isClosed;
}
