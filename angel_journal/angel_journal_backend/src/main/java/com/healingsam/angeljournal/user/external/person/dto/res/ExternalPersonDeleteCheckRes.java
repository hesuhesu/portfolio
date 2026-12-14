package com.healingsam.angeljournal.user.external.person.dto.res;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.external.person.enums.ExternalType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExternalPersonDeleteCheckRes {

    private Integer patientOid;
    private Integer schoolOid;
}
