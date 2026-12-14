package com.hanahearing.call.history.dto.req;

import com.hanahearing.domain.enums.CallStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CallHistoryModifyReqWrap {

    @Valid
    private List<CallHistoryModifyReq> list;
}
