import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { usePostV1PromSchCreate } from "../../../../hooks/stamp_advancement_management/usePostV1PromSchCreate";
import { gymInfo, jwtInfo, showToastAtom } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useTranslation } from 'react-i18next';

interface YMD {
    year: number;
    month: number;
    date: number;
}


const RegisterScheduleModal = ({ dates }: { dates: YMD[]; }) => {

    const { t } = useTranslation();

    const qc = useQueryClient();
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const showToast = useSetAtom(showToastAtom);
    const { resetModal } = useModal();
    const { mutate: postV1PromSchCreate } = usePostV1PromSchCreate();

    const handleCancel = () => resetModal(1);

    const handleSave = () => {
        postV1PromSchCreate(
            {
                gym_id: gym?.gymId ?? null,
                g_master_id: jwt?.sub ?? null,
                prom_sch_ymd_list: dates.map((data: YMD) => dayjs(`${data.year}-${data.month + 1}-${data.date}`).format('YYYY-MM-DD')),
            },
            {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) {
                        qc.invalidateQueries({
                            queryKey: ['postV1PromSchList'],
                        });
                        showToast({
                            string: t('promotionDateRegistered'),
                            type: 0
                        });
                        resetModal(1);
                    } else {
                        showToast({
                            string: `${res?.data?.message}`,
                            type: 1
                        });
                        resetModal(1);
                    }
                },
                onError: () => {
                    showToast({
                        string: t('promotionDateRegisterFailed'),
                        type: 1
                    });
                    resetModal(1);
                }
            }
        );
    };

    return (
        <Modal.Body className='custom_popup list_screen_failed_popup'>
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                onClick={handleCancel}
            >
                <img
                    alt=""
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>

            <div className='custom_popup_body'>
                <h2 className='mb-0' style={{ padding: '30px 0 0 0' }}>
                    {t('confirmRegisterSelectedDates1')} <br />{t('confirmRegisterSelectedDates2')}
                </h2>

                <div className='custom_table_btn pt30'>
                    <button className='all_btn light_blue_btn width_64 height_46' onClick={handleCancel}> {t('cancelButt')} </button>
                    <button className='all_btn blue_btn width_64 height_46 ml10' onClick={handleSave}> {t('saveButt2')} </button>
                </div>
            </div>
        </Modal.Body>
    );
};

export default RegisterScheduleModal;