package com.healingsam.angeljournal.user.external.person.dto.req;

import jakarta.validation.constraints.NotEmpty;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExternalPersonSaveAllReq {

    @NotEmpty(message = "인원을 추가해주세요.")
    private List<ExternalPersonSaveReq> list = new ArrayList<>();

}
