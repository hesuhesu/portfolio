package com.healingsam.angeljournal.user.diary.log.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CountRes {

    private Integer cnt;
    private String symptomCategory;
    private String gender;
    private String date;
}
