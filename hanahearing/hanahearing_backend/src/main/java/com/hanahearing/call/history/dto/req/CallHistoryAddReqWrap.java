package com.hanahearing.call.history.dto.req;

import jakarta.validation.Valid;
import java.util.List;
import lombok.Data;

@Data
public class CallHistoryAddReqWrap {

    @Valid
    private List<CallHistoryAddReq> list;
}
