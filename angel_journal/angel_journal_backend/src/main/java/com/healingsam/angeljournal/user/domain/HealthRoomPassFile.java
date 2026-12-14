package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.file.enums.FileType;
import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HealthRoomPassFile {

    private Integer oid;

    private Integer healthRoomPassOid;

    private String name;

    private String originName;

    private String path;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private FileType type;
}
