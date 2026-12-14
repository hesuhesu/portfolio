package com.healingsam.angeljournal.user.worker.mapper;

import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.domain.Worker;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerHealthModifyReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerListReq;
import com.healingsam.angeljournal.user.worker.dto.res.WorkerCheckRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface WorkerMapper {

    Optional<Worker> selectByOid(Integer oid);

    List<Worker> selectByOidList(List<Integer> oid);

    Optional<Worker> selectByOidAndSchoolOid(int oid, int schoolOid);

    List<Worker> selectWorkerList(WorkerListReq workerListReq);

    int selectWorkerListCount(WorkerListReq workerListReq);

    int insertWorker(Worker worker);

    int updateWorkerHealth(WorkerHealthModifyReq workerHealthModifyReq);

    int updateByOid(Worker worker);

    int deleteByOid(int oid);

    int deleteByOidList(List<Integer> oid);

    List<Worker> selectBasicByOidList(@Param("oid") List<Integer> oid);

    List<WorkerCheckRes> selectWorkersWithRecords(@Param("oid") List<Integer> oid);
}
