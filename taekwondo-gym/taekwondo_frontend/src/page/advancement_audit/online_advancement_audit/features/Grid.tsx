import { useState, useMemo } from "react";
import classNames from "classnames";
import { PostV1PromTargetStudentListForm, PostV1PromTargetStudentListFormItem } from "../../../../interface/stamp_advancement_management";
import dayjs from "dayjs";
import { useTranslation } from 'react-i18next';

interface ListProps {
    copyData: PostV1PromTargetStudentListForm | null;
    photoQueries: any;
    selectedStudents: PostV1PromTargetStudentListFormItem[];
    setSelectedStudents: (data: PostV1PromTargetStudentListFormItem[]) => void;
}

interface GroupedData {
    [key: string]: GymUserInfo[];
}

interface GymUserInfo {
    GYM_USER_NAME: string;
    GYM_USER_BRTH_YMD: string;
    GYM_USER_DAN: number;
    GYM_USER_POOM: number;
    STUDENT_ID: string;
    GYM_USER_GEUB: number;
    GYM_USER_IMG: string | null;
}

const Grid = ({ copyData, photoQueries, selectedStudents, setSelectedStudents }: ListProps) => {

    const { t } = useTranslation();

    // groupedData는 학생들을 그룹화한 데이터를 반환
    const groupedData = useMemo(() => {
        const groups: GroupedData = {};

        copyData?.info?.forEach((student) => {
            const { GYM_USER_DAN, GYM_USER_POOM } = student;
            let key = "";

            if (GYM_USER_DAN === 0 && GYM_USER_POOM === 0) {
                key = t('noDanNoPoom');
            } else if (GYM_USER_DAN > 0) {
                key = `${GYM_USER_DAN}${t('dan')}`;
            } else if (GYM_USER_POOM > 0) {
                key = `${GYM_USER_POOM}${t('poom')}`;
            }

            if (!groups[key]) groups[key] = [];
            groups[key].push(student);
        });

        return groups;
    }, [copyData]);

    // 그룹의 모든 학생이 선택되었는지 확인하는 함수
    const isGroupAllSelected = (groupKey: string) => {
        return groupedData[groupKey]?.every((user) =>
            selectedStudents.some((s) => s.STUDENT_ID === user.STUDENT_ID)
        );
    };

    // 그룹을 선택하거나 선택 해제하는 함수
    const toggleGroup = (groupKey: string) => {
        const group = groupedData[groupKey];
        const allSelected = isGroupAllSelected(groupKey);

        let updated: PostV1PromTargetStudentListFormItem[];

        if (allSelected) {
            // 그룹 전체 제거
            updated = selectedStudents.filter(
                (student) => !group.some((user) => user.STUDENT_ID === student.STUDENT_ID)
            );
        } else {
            // 중복 제거 후 추가
            const existingIds = new Set(selectedStudents.map((s) => s.STUDENT_ID));
            const newStudents = group
                .filter((user) => !existingIds.has(user.STUDENT_ID))
                .map((user) => user as PostV1PromTargetStudentListFormItem);
            updated = [...selectedStudents, ...newStudents];
        }

        setSelectedStudents(updated);
    };

    // 개별 학생을 선택하거나 선택 해제하는 함수
    const toggleSingle = (user: PostV1PromTargetStudentListFormItem) => {
        const exists = selectedStudents.some((s) => s.STUDENT_ID === user.STUDENT_ID);

        let updated: PostV1PromTargetStudentListFormItem[];
        if (exists) {
            updated = selectedStudents.filter((s) => s.STUDENT_ID !== user.STUDENT_ID);
        } else {
            updated = [...selectedStudents, user];
        }

        setSelectedStudents(updated);
    };

    return (
        <div className="list_section">
            {Object.entries(groupedData)
                .sort(([a], [b]) => {
                    const getOrder = (key: string) => {
                        if (key === t('noDanNoPoom')) return 0; // 가장 낮은 우선순위
                        if (key.includes(t('poom'))) return 100 + parseInt(key.replace(t('poom'), ""), 10); // 그 다음
                        if (key.includes(t('dan'))) return 200 + parseInt(key.replace(t('dan'), ""), 10); // 가장 높은 우선순위
                        return 9999; // 예외 처리용
                    };

                    return getOrder(a) - getOrder(b); // 오름차순 정렬
                })
                .map(([groupName, students], index) => (
                    <div key={groupName + index}>
                        {/* 그룹 체크박스 */}
                        <div className="form-check list_chkbox mt-34px">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id={`group-check-${groupName}`}
                                checked={isGroupAllSelected(groupName)}
                                onChange={() => toggleGroup(groupName)}
                            />
                            <label
                                className="form-check-label"
                                htmlFor={`group-check-${groupName}`}
                            >
                                {t('level')}<span>{groupName}</span>
                            </label>
                        </div>

                        {/* 유저 카드 리스트 */}
                        <div className="cand_grid_outer">
                            {students.map((user) => {
                                const isSelected = selectedStudents.some((s) => s.STUDENT_ID === user.STUDENT_ID);

                                const query = photoQueries.find(
                                    (q: any) => q.data?.studentId === user.STUDENT_ID
                                );
                                const blobUrl = query?.data?.blob ? URL.createObjectURL(query.data.blob) : undefined;
                                return (
                                    <div
                                        key={user.STUDENT_ID}
                                        className={classNames("cand_item", {
                                            active: isSelected,
                                        })}
                                        onClick={() => toggleSingle(user as PostV1PromTargetStudentListFormItem)}
                                        style={{
                                            border: isSelected ? 'solid 4px #2B73FB' : 'solid 4px transparent',
                                            borderRadius: "8px",
                                            cursor: "pointer",
                                            boxSizing: 'border-box', // ✅ 이게 없으면 크기 늘어남!
                                        }}
                                        title={user.GYM_USER_NAME}
                                    >
                                        <div className="cand_top">
                                            {user.GYM_USER_IMG ?
                                                <img width="60" height="60" src={blobUrl} className="rounded-circle mx-auto d-block" alt="Nan image" style={{ objectFit: 'cover', width: '60px', height: '60px', mixBlendMode: 'multiply' }} />
                                                :
                                                <img width="60" height="60" className="rounded-circle mx-auto d-block"
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                                                    style={{ objectFit: 'cover', width: '60px', height: '60px', mixBlendMode: 'multiply' }}
                                                />
                                            }
                                            <div className="cand_info">
                                                <div className="cand_name">{user.GYM_USER_NAME}</div>
                                                <div>{dayjs(user.GYM_USER_BRTH_YMD).format('YYYY.MM.DD')}</div>
                                            </div>
                                        </div>
                                        <div className="cand_content">
                                            <div>{t('currentLevel')}</div>
                                            <div>
                                                {user.GYM_USER_POOM > 0
                                                    ? `${user.GYM_USER_POOM}${t('poom')} / `
                                                    : user.GYM_USER_DAN > 0
                                                        ? `${user.GYM_USER_DAN}${t('dan')} / `
                                                        : ""}{" "}
                                                {user.GYM_USER_GEUB}{t('geub')}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
        </div>
    );
};

export default Grid;