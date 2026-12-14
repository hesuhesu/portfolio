package com.healingsam.angeljournal.user.file.dto.req;

import com.healingsam.angeljournal.user.file.enums.FileType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class File {

    private Integer oid;

    private Integer parentDomainOid;

    private String name;

    private String originName;

    private String path;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private FileType type;
}