package com.healingsam.angeljournal.user.main.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MainUserRes {

    private String type;
    private String oid;
    private String schoolOid;
    private String classroom;
    private String name;
    private String gender;
}
