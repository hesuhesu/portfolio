package com.healingsam.angeljournal.user.worker.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkerCheckRes {

    private Integer patientOid;
    private Integer schoolOid;
}
