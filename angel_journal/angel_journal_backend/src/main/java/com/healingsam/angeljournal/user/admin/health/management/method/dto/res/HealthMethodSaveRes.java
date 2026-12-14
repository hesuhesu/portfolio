package com.healingsam.angeljournal.user.admin.health.management.method.dto.res;

import com.healingsam.angeljournal.user.domain.AdminHealthManagementMethod;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HealthMethodSaveRes {

    @Schema(hidden = true)
    private Integer oid;
}
