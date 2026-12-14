import { useState, useMemo } from "react";
import classNames from "classnames";
import { PostV1PromTargetStudentListForm } from "../../../../interface/stamp_advancement_management";
import dayjs from "dayjs";

interface ListProps {
    copyData: PostV1PromTargetStudentListForm | null;
    photoQueries: any;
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

const List = ({ copyData, photoQueries }: ListProps) => {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

    const groupedData = useMemo(() => {
        const groups: GroupedData = {};

        copyData?.info?.forEach((student) => {
            const { GYM_USER_DAN, GYM_USER_POOM } = student;
            let key = "";

            if (GYM_USER_DAN === 0 && GYM_USER_POOM === 0) {
                key = "무품무단";
            } else if (GYM_USER_DAN > 0) {
                key = `${GYM_USER_DAN}단`;
            } else if (GYM_USER_POOM > 0) {
                key = `${GYM_USER_POOM}품`;
            }

            if (!groups[key]) groups[key] = [];
            groups[key].push(student);
        });

        return groups;
    }, [copyData]);

    const isGroupAllSelected = (groupKey: string) => {
        return groupedData[groupKey]?.every((user) =>
            selectedIds.has(user.STUDENT_ID)
        );
    };

    const toggleGroup = (groupKey: string) => {
        const group = groupedData[groupKey];
        const allSelected = isGroupAllSelected(groupKey);
        const newSelected = new Set(selectedIds);

        group.forEach((user) => {
            if (allSelected) {
                newSelected.delete(user.STUDENT_ID);
            } else {
                newSelected.add(user.STUDENT_ID);
            }
        });

        setSelectedIds(newSelected);
    };

    const toggleSingle = (id: string) => {
        const newSelected = new Set(selectedIds);
        if (newSelected.has(id)) newSelected.delete(id);
        else newSelected.add(id);
        setSelectedIds(newSelected);
    };

    return (
        <div className="list_section">
            {Object.entries(groupedData).map(([groupName, students], index) => (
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
                            품계<span>{groupName}</span>
                        </label>
                    </div>

                    {/* 유저 카드 리스트 */}
                    <div className="cand_grid_outer">
                        {students.map((user) => {
                            const isSelected = selectedIds.has(user.STUDENT_ID);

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
                                    onClick={() => toggleSingle(user.STUDENT_ID)}
                                    style={{
                                        border: isSelected ? 'solid 4px #2B73FB' : 'solid 4px transparent',
                                        borderRadius: "8px",
                                        cursor: "pointer",
                                        boxSizing: 'border-box', // ✅ 이게 없으면 크기 늘어남!
                                    }}
                                >
                                    <div className="cand_top">
                                        {user.GYM_USER_IMG ?
                                            <img width="60" height="60" src={blobUrl} className="rounded-circle mx-auto d-block" alt="Nan image" style={{ objectFit: 'cover', width: '60px', height: '60px', mixBlendMode: 'multiply' }} />
                                            :
                                            <img width="60" height="60" src={blobUrl} className="rounded-circle mx-auto d-block" alt="Nan image" style={{ objectFit: 'cover', width: '60px', height: '60px', mixBlendMode: 'multiply' }} />
                                        }
                                        <div className="cand_info">
                                            <div>{user.GYM_USER_NAME}</div>
                                            <div>{dayjs(user.GYM_USER_BRTH_YMD).format('YYYY.MM.DD')}</div>
                                        </div>
                                    </div>
                                    <div className="cand_content">
                                        <div>현재 품계</div>
                                        <div>
                                            {user.GYM_USER_POOM > 0
                                                ? `${user.GYM_USER_POOM}품 / `
                                                : user.GYM_USER_DAN > 0
                                                    ? `${user.GYM_USER_DAN}단 / `
                                                    : ""}{" "}
                                            {user.GYM_USER_GEUB}급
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

export default List;
