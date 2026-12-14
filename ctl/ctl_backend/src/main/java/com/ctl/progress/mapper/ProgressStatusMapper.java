package com.ctl.progress.mapper;

import com.ctl.common.entity.ProgressStatus;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ProgressStatusMapper {

    Optional<ProgressStatus> findByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    Optional<ProgressStatus> findCompleteOrAutoByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    List<String> findExistingInvoiceNos(@Param("invoiceNos") Collection<String> invoiceNos);

    boolean existsCompletedByInvoiceNos(@Param("invoiceNos") Collection<String> invoiceNos);

    void insertProgressStatus(ProgressStatus progressStatus);

    void updateProgressStatusAfterEvaluation(ProgressStatus progressStatus);
}