package com.healingsam.angeljournal.user.worker.dto.req;

import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkerOidReq {

    private List<Integer> workerOid = new ArrayList<>();
}
