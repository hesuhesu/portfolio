package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.file.enums.FileType;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HealthManagementMethodFile {

    private Integer oid;

    private Integer healthManagementMethodOid;

    private String name;

    private String originName;

    private String path;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private FileType type;
}
