package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.user.diary.dto.req.DiaryReq;
import com.healingsam.angeljournal.user.diary.dto.req.DiarySaveReq;
import com.healingsam.angeljournal.user.domain.Diary;
import com.healingsam.angeljournal.user.domain.DiaryLog;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.domain.SymptomLog;
import com.healingsam.angeljournal.user.domain.TreatmentLog;
import com.healingsam.angeljournal.user.symptom.log.dto.req.SaveSymptomLogReq;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentReq;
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
public class TransferVO {

    private DiarySaveReq diarySaveReq;
    private List<Data> data = new ArrayList<>();

    @lombok.Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Data {

        private Student student;
        private DiaryLog diaryLog;
        private SymptomLog symptomLog;
        private TreatmentLog treatmentLog;
    }
}
