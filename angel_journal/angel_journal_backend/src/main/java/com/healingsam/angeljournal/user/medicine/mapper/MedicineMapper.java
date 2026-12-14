package com.healingsam.angeljournal.user.medicine.mapper;

import com.healingsam.angeljournal.user.domain.Medicine;
import com.healingsam.angeljournal.user.medicine.dto.res.MedicineRes;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MedicineMapper {

    Optional<MedicineRes> selectByOid(int oid);

    List<Medicine> selectByItemOid(String oid, int schoolOid);

    Optional<Medicine> selectByOid2(int oid);

    List<MedicineRes> findMedicinesBySchool(Integer schoolOid);

    List<Integer> noMedicineSchoolList();

    boolean existsBaseMedicine(int schoolOid);

    int insertBaseMedicine(int schoolOid, int memberOid, Set<String> subList);

    int insertMedicine(Medicine medicine);

    int updateByOid(Medicine medicine);

    int deleteByOid(int oid);
}
