package com.healingsam.angeljournal.user.diary.log.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.diary.log.file.dto.res.DiaryLogFileRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "일지 로그 응답 DTO")
public class DiaryStatusListRes {

    private Integer oid;
    private String flag;

    private String personalNumber;
    private String grade;
    private String className;
    private String name;
    private String gender;
    private String symptom;
    private String treatment;
    private YN tocareYn;
    private YN specialYn;
    private String category;

    private String date;

    @JsonIgnore
    private String ddate;

    @JsonProperty("lTime")
    @JsonIgnore
    private String lTime;

    private String author;

    @Schema(description = "이미지 목록")
    private List<DiaryLogFileRes> imageList = new ArrayList<>();

}
