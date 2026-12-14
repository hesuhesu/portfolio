import { useState } from "react";
import { gymInfo, jwtInfo } from "../../../common/state";
import { useAtomValue } from "jotai";
import { usePostV1PromSchList } from "../../../hooks/stamp_advancement_management/usePostV1PromSchList";
import MonthCalendar from "./features/MonthCalendar";
import YearCalendar from "./features/YearCalendar";
import dayjs from "dayjs";

const AdvancementScheduleManagement = () => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const today = dayjs();
    const [year, setYear] = useState(today.year());
    const [month, setMonth] = useState(today.month());
    const [mode, setMode] = useState("month"); // "year" or "month"
    const { data: postV1PromSchList } = usePostV1PromSchList({
        g_master_id: jwt?.sub ?? null,
        gym_id: gym?.gymId ?? null,
    })

    return (
        <div className="body-box">
            {mode === "year" ?
                <YearCalendar setMode={setMode} postV1PromSchList={postV1PromSchList} year={year} setYear={setYear} month={month} setMonth={setMonth} />
                : <MonthCalendar setMode={setMode} postV1PromSchList={postV1PromSchList} year={year} setYear={setYear} month={month} setMonth={setMonth} />}
        </div>
    );
}

export default AdvancementScheduleManagement;
