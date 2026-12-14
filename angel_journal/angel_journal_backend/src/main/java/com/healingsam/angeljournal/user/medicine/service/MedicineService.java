package com.healingsam.angeljournal.user.medicine.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.bang1004.dto.res.DrugItemRes;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import com.healingsam.angeljournal.user.commcode.service.CommcodeCacheService;
import com.healingsam.angeljournal.user.domain.Commcode;
import com.healingsam.angeljournal.user.domain.Medicine;
import com.healingsam.angeljournal.user.domain.Medicine.MedicineType;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.medicine.dto.req.MedicineModifyReq;
import com.healingsam.angeljournal.user.medicine.dto.req.MedicineSaveReq;
import com.healingsam.angeljournal.user.medicine.dto.res.MedicineRes;
import com.healingsam.angeljournal.user.medicine.dto.res.MedicineRes.SymptomInfo;
import com.healingsam.angeljournal.user.medicine.mapper.MedicineMapper;
import com.healingsam.angeljournal.user.medicine.request.mapper.MedicineRequestMapper;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.school.service.SchoolService;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomRes;
import com.healingsam.angeljournal.user.symptom.mapper.SymptomMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class MedicineService {

    private final MemberMapper memberMapper;
    private final MedicineMapper medicineMapper;
    private final MedicineRequestMapper medicineRequestMapper;
    private final SchoolMapper schoolMapper;
    private final Bang1004Mapper bang1004Mapper;
    private final CommcodeMapper commcodeMapper;
    private final SchoolService schoolService;
    private final CommcodeCacheService commcodeCacheService;
    private final SymptomMapper symptomMapper;
    private final AuthUtils authUtils;

    // 천사방 약품 상세 조회
    public DrugItemRes findBangItem(int oid) {
        CustomRoutingDataSource.setTenant();

        try {
            return bang1004Mapper.selectShopItemByOid(String.valueOf(oid)).orElseThrow(
                () -> new CommonException(ExceptionCode.BANG_1004_MEDICINE_ITEM_NOT_FOUND));
        } finally {
            // 천사방 DB 사용 후 메인 DB로 복원
            CustomRoutingDataSource.clear();
        }
    }

    // 등록된 약품 단일 조회 (캐싱 적용: 10분)
    @Cacheable(value = "medicineDetail", key = "#oid", unless = "#result == null")
    public MedicineRes findByOid(int oid) {
        MedicineRes response = medicineMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(response.getSchoolOid());

        CustomRoutingDataSource.setTenant();

        try {
            DrugItemRes item = bang1004Mapper.selectShopItemByOid(response.getBang1004ItemOid())
                .orElseThrow(
                    () -> new CommonException(ExceptionCode.BANG_1004_MEDICINE_ITEM_NOT_FOUND));

            response.setForm(item.getForm());
            response.setEffect(item.getEffect());
            response.setMaker(item.getMaker());
            response.setType(item.getType());
            response.setUsage(item.getUsage());
            response.setUrl(item.getUrl());
            response.setStoreMethod(item.getStoreMethod());
            response.setSymptomCategoryList(
                Arrays.stream(response.getSympCatcode().split(",")).toList());
        } finally {
            // 천사방 DB 사용 후 메인 DB로 복원
            CustomRoutingDataSource.clear();
        }

        return response;
    }

    // 등록된 의약품 목록 조회 (캐싱 적용: 10분)
    @Cacheable(value = "registeredMedicine", key = "#schoolOid", unless = "#result == null || #result.isEmpty()")
    public List<MedicineRes> findRegisteredMdicineList(Integer schoolOid) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 천사일지 약품 목록 조회
        List<MedicineRes> response = medicineMapper.findMedicinesBySchool(schoolOid);

        // 계통별 전체 상세 개수 및 이름 캐시
        Map<String, Integer> totalDetailCountByCategory = new java.util.HashMap<>();
        Map<String, List<String>> allDetailNamesByCategory = new java.util.HashMap<>();

        // 사용 증상계통 정리
        for (MedicineRes medicineRes : response) {
            if (medicineRes.getSympCatcode() != null && !medicineRes.getSympCatcode().isBlank()) {

                medicineRes.setSymptomCategoryList(new ArrayList<>());

                List<String> detailNameList = new ArrayList<>();
                if (medicineRes.getSympDetailNames() != null && !medicineRes.getSympDetailNames()
                    .isBlank()) {
                    detailNameList = MapperUtils.toObject(
                        medicineRes.getSympDetailNames(),
                        new com.fasterxml.jackson.core.type.TypeReference<List<String>>() {
                        }
                    );
                }

                String[] category = medicineRes.getSympCatcode().split(",");

                for (String code : category) {
                    // 캐싱된 증상계통 코드 조회
                    Commcode commcode = commcodeCacheService.getSymptomCategoryCode(code)
                        .orElseThrow(
                            () -> new CommonException(ExceptionCode.SYMPTOM_CATEGORY_NOT_FOUND,
                                HttpStatus.INTERNAL_SERVER_ERROR.getReasonPhrase()));

                    // 계통별 전체 상세 목록/개수 캐시
                    Integer totalCount = totalDetailCountByCategory.get(code);
                    List<String> allDetailNames = allDetailNamesByCategory.get(code);
                    if (totalCount == null) {
                        List<SymptomRes> symptomAll = symptomMapper.selectBySchoolAndSC(code,
                            schoolOid);
                        if (symptomAll.isEmpty()) {
                            symptomAll = symptomMapper.selectBySchoolAndSC(code, 0);
                        }
                        allDetailNames = symptomAll.stream()
                            .map(SymptomRes::getSymptom)
                            .toList();
                        totalCount = allDetailNames.size();
                        totalDetailCountByCategory.put(code, totalCount);
                        allDetailNamesByCategory.put(code, allDetailNames);
                    }

                    // 이 약품에서 선택된 상세 중, 해당 계통(code)에 속하는 상세만 필터
                    List<String> detailListForCode = new ArrayList<>();
                    if (!detailNameList.isEmpty() && allDetailNames != null) {
                        detailListForCode = allDetailNames.stream()
                            .filter(detailNameList::contains)
                            .toList();
                    }

                    // 선택된 상세가 없으면 계통명만 노출
                    if (detailListForCode.isEmpty()) {
                        medicineRes.getSymptomCategoryList().add(commcode.getCodeValue());
                    } else {
                        // 해당 계통의 전체 상세 개수 이상이면 "전체 선택"으로 간주 → 계통명만
                        if (totalCount > 0 && detailListForCode.size() >= totalCount) {
                            medicineRes.getSymptomCategoryList().add(commcode.getCodeValue());
                        } else {
                            medicineRes.getSymptomCategoryList().add(
                                commcode.getCodeValue() + "(" + String.join(",", detailListForCode)
                                    + ")");
                        }
                    }

                    if (medicineRes.getSymptomCategoryInfo() == null) {
                        medicineRes.setSymptomCategoryInfo(new ArrayList<>());
                    }

                    medicineRes.getSymptomCategoryInfo().add(
                        SymptomInfo.builder().symptomCategory(commcode.getCodeValue())
                            .symptomCategoryCode(code).build());
                }
            }
        }

        CustomRoutingDataSource.setTenant();

        // 천사방 약품 데이터와 연결
        try {
            if (!response.isEmpty()) {
                List<DrugItemRes> itemList = bang1004Mapper.selectMedicineListByOid(
                    response.stream().map(e -> Integer.parseInt(e.getBang1004ItemOid())).toList());

                Map<String, DrugItemRes> itemListMap = itemList.stream()
                    .collect(Collectors.toMap(DrugItemRes::getOid, e -> e));

                for (MedicineRes medicineRes : response) {
                    if (medicineRes.getBang1004ItemOid() != null) {
                        DrugItemRes item = Optional.of(
                            itemListMap.get(medicineRes.getBang1004ItemOid())).orElseThrow(
                            () -> new CommonException(
                                ExceptionCode.BANG_1004_MEDICINE_ITEM_NOT_FOUND));

//                medicineRes.setAbbrName(item.getAbbrName());
                        medicineRes.setEffect(item.getEffect());
                        medicineRes.setMaker(item.getMaker());
                        medicineRes.setType(item.getType());
                        medicineRes.setUsage(item.getUsage());
                        medicineRes.setUrl(item.getUrl());
                        medicineRes.setStoreMethod(item.getStoreMethod());
                    }
                }
            }
        } finally {
            // 천사방 DB 사용 후 메인 DB로 복원
            CustomRoutingDataSource.clear();
        }

        return response;
    }

    // 학교에 약품 추가 및 응답 생성 (캐시 무효화)
    @CacheEvict(value = "registeredMedicine", key = "#request.schoolOid")
    public MedicineRes addSchoolMedicineAndBuildResponse(MedicineSaveReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<Medicine> medicines = medicineMapper.selectByItemOid(request.getBang1004ItemOid(),
            request.getSchoolOid());

        if (!medicines.isEmpty()) {
            throw new CommonException((ExceptionCode.MEDICINE_ALREADY_REGISTERED));
        }

        schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        CustomRoutingDataSource.setTenant();

        // 천사방 의약품 조회
        DrugItemRes drugItem = bang1004Mapper.selectShopItemByOid(request.getBang1004ItemOid())
            .orElseThrow(
                () -> new CommonException(ExceptionCode.BANG_1004_MEDICINE_ITEM_NOT_FOUND));

        CustomRoutingDataSource.clear();

        Medicine medicine = Medicine.builder().firmName(drugItem.getMaker())
            .drugName(drugItem.getName()).abbrName(request.getAbbrName())
            .sympCatcode(String.join(",", request.getSymptomCategoryCodeList()))
            .sympDetailOids(
                request.getSymptomBaseOidList() == null || request.getSymptomBaseOidList().isEmpty()
                    ? null
                    : request.getSymptomBaseOidList().stream().map(String::valueOf)
                        .collect(java.util.stream.Collectors.joining(",")))
            .sympDetailNames(
                request.getSymptomBaseNameList() == null || request.getSymptomBaseNameList()
                    .isEmpty() ? null :
                    MapperUtils.toJSON(request.getSymptomBaseNameList()))
            .qttyDose(request.getUsingAmount()).unitDose(request.getUnit())
            .schoolOid(request.getSchoolOid()).dbsts("A").bang1004ItemOid(drugItem.getOid())
            .expireDate1(request.getExpireDate1()).expireDate2(request.getExpireDate2())
            .type(drugItem.getType().equals("의약품") ? MedicineType.DRUG : MedicineType.QUASI)
            .build();

        // 저장
        int result = medicineMapper.insertMedicine(medicine);

        if (result < 1) {
            throw new CommonException(ExceptionCode.MEDICINE_INSERT_FAILED);
        }

        // 이미 조회한 데이터를 사용하여 응답 생성 (DB 재조회 없음)
        MedicineRes response = buildMedicineResFromRegistration(medicine, drugItem, request);

        // 약품 등록 후 전체 목록 캐시를 비동기로 미리 채우기 (프론트엔드에서 바로 조회할 때 빠르게 응답)
        preloadRegisteredMedicineCacheAsync(request.getSchoolOid());

        return response;
    }

    // 약품 등록용 메서드 (기존 호환성 유지)
    public Medicine addSchoolMedicine(MedicineSaveReq request) {
        MedicineRes response = addSchoolMedicineAndBuildResponse(request);
        // Medicine 엔티티 반환이 필요한 경우를 위해 유지
        return medicineMapper.selectByOid2(response.getOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_NOT_FOUND));
    }

    // 약품 등록 후 응답 생성 (이미 조회한 데이터 재사용)
    private MedicineRes buildMedicineResFromRegistration(Medicine medicine, DrugItemRes drugItem,
        MedicineSaveReq request) {
        MedicineRes response = MedicineRes.builder()
            .oid(medicine.getOid())
            .drugName(medicine.getDrugName())
            .abbrName(medicine.getAbbrName())
            .qttyDose(medicine.getQttyDose() != null ? medicine.getQttyDose().toString() : null)
            .unitDose(medicine.getUnitDose())
            .bang1004ItemOid(medicine.getBang1004ItemOid())
            .expireDate1(medicine.getExpireDate1())
            .expireDate2(medicine.getExpireDate2())
            .sympCatcode(medicine.getSympCatcode())
            .build();

        // 천사방 약품 정보 설정
        response.setForm(drugItem.getForm());
        response.setEffect(drugItem.getEffect());
        response.setMaker(drugItem.getMaker());
        response.setType(drugItem.getType());
        response.setUsage(drugItem.getUsage());
        response.setUrl(drugItem.getUrl());
        response.setStoreMethod(drugItem.getStoreMethod());

        // 증상계통 목록 설정
        if (medicine.getSympCatcode() != null && !medicine.getSympCatcode().isBlank()) {
            List<String> symptomCategoryList = new ArrayList<>();
            List<SymptomInfo> symptomCategoryInfo = new ArrayList<>();

            String[] categoryCodes = medicine.getSympCatcode().split(",");
            for (String code : categoryCodes) {
                // 캐싱된 증상계통 코드 조회
                Commcode commcode = commcodeCacheService.getSymptomCategoryCode(code)
                    .orElseThrow(() -> new CommonException(ExceptionCode.SYMPTOM_CATEGORY_NOT_FOUND,
                        HttpStatus.INTERNAL_SERVER_ERROR.getReasonPhrase()));

                symptomCategoryList.add(commcode.getCodeValue());
                symptomCategoryInfo.add(
                    SymptomInfo.builder()
                        .symptomCategory(commcode.getCodeValue())
                        .symptomCategoryCode(code)
                        .build());
            }

            response.setSymptomCategoryList(symptomCategoryList);
            response.setSymptomCategoryInfo(symptomCategoryInfo);
        }

        return response;
    }

    /**
     * 소속 검사(checkBelong, approved=Y) 없이 학교 단위 기본 약품만 보장한다.
     * <p>회원가입·연동(JWT 없음), {@code MemberService}에서 소속 학교 insert/update 직후(승인 대기 포함) 등
     * 서비스 레이어에서 이미 권한·소속이 확정된 뒤에만 호출할 것.
     */
    @Transactional
    public void saveBaseMedicineForRegistration(int schoolOid, int memberOid) {
        insertBaseMedicineIfAbsent(schoolOid, memberOid);
    }

    // 기본 약품 추가 (일반 API: 로그인 사용자 소속 학교 검증)
    @Transactional
    public void saveBaseMedicine(int schoolOid, int memberOid) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        insertBaseMedicineIfAbsent(schoolOid, memberOid);
    }

    private void insertBaseMedicineIfAbsent(int schoolOid, int memberOid) {
        if (!medicineMapper.existsBaseMedicine(schoolOid)) {

            Set<String> list = schoolService.schoolSubList(schoolOid);

            if (list.isEmpty()) {
                log.error("학교별 기본 증상 추가 에러 - 학교 구분 데이터 없음, schoolOid: {}", schoolOid);
                throw new CommonException(ExceptionCode.INVALID_CONDITION);
            }

            medicineMapper.insertBaseMedicine(schoolOid, memberOid, list);
        }
    }

    // 등록된 약품 수정 (캐시 무효화)
    @CacheEvict(value = "registeredMedicine", allEntries = true)
    public MedicineRes modifyMedicine(MedicineModifyReq request) {

        Medicine medicine = medicineMapper.selectByOid2(request.getOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(medicine.getSchoolOid());

        medicine.setAbbrName(request.getAbbrName());
        medicine.setUnitDose(request.getUnit());
        medicine.setQttyDose(request.getUsingAmount());
        medicine.setExpireDate1(request.getExpireDate1());
        medicine.setExpireDate2(request.getExpireDate2());
        medicine.setSympCatcode(String.join(",", request.getSymptomCategoryCodeList()));
        if (request.getSymptomBaseOidList() != null) {
            medicine.setSympDetailOids(
                request.getSymptomBaseOidList().isEmpty()
                    ? null
                    : request.getSymptomBaseOidList().stream().map(String::valueOf)
                        .collect(java.util.stream.Collectors.joining(",")));
        }
        if (request.getSymptomBaseNameList() != null && !request.getSymptomBaseNameList()
            .isEmpty()) {
            medicine.setSympDetailNames(
                MapperUtils.toJSON(request.getSymptomBaseNameList())
            );
        } else {
            medicine.setSympDetailNames(null);
        }

        medicineMapper.updateByOid(medicine);

        return findByOid(request.getOid());
    }

    // 약품 목록 캐시 무효화 헬퍼 메서드
    @CacheEvict(value = "registeredMedicine", key = "#schoolOid")
    public void evictRegisteredMedicineCache(Integer schoolOid) {
        // AOP를 통한 캐시 무효화를 위한 메서드
    }


    // 등록된 약품 삭제 (캐시 무효화 - 전체 약품 목록 캐시 초기화 및 재조회)
    @Transactional
    @CacheEvict(value = {"registeredMedicine", "medicineDetail"}, allEntries = true)
    public void removeMedicine(List<Integer> medicineOid) {

        Set<Integer> affectedSchoolOids = new HashSet<>();

        for (int oid : medicineOid) {
            Medicine medicine = medicineMapper.selectByOid2(oid)
                .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_NOT_FOUND));

            authUtils.isSchoolMemberBySchoolOid(medicine.getSchoolOid());

            affectedSchoolOids.add(medicine.getSchoolOid());
            medicineMapper.deleteByOid(oid);
        }

        // 영향받은 학교들의 약품 목록 캐시를 즉시 재조회하여 캐시 갱신
        for (Integer schoolOid : affectedSchoolOids) {
            try {
                // 캐시가 무효화되었으므로 재조회하여 새로운 캐시 생성
                findRegisteredMdicineList(schoolOid);
                log.info("약품 삭제 후 캐시 재조회 완료 - schoolOid: {}", schoolOid);
            } catch (Exception e) {
                log.error("약품 삭제 후 캐시 재조회 실패 - schoolOid: {}", schoolOid, e);
            }
        }
    }

    // 약품 목록 캐시 미리 로드 (약품 등록 후 비동기로 캐시에 저장)
    @Async
    public void preloadRegisteredMedicineCacheAsync(Integer schoolOid) {
        // 약품 등록 후 전체 목록을 비동기로 조회하여 캐시에 저장
        // 다음 조회 시 캐시에서 빠르게 응답
        try {
            findRegisteredMdicineList(schoolOid);
            log.info("약품 목록 캐시 프리로드 완료 - schoolOid: {}", schoolOid);
        } catch (Exception e) {
            log.error("약품 목록 캐시 프리로드 실패 - schoolOid: {}", schoolOid, e);
        }
    }
}
