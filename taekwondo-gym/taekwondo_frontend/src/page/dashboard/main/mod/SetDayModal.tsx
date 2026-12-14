import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { gymInfo, jwtInfo, showToastAtom } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { usePostV1PromSchMinAttDays } from "../../../../hooks/stamp_advancement_management/usePostV1PromSchMinAttDays";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from 'react-i18next';

const SetDayModal = ({ GYM_MIN_ATT_DAYS }: { GYM_MIN_ATT_DAYS: number }) => {

    const { t } = useTranslation();

    const qc = useQueryClient();
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const { resetModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const [day, setDay] = useState<number>(GYM_MIN_ATT_DAYS);
    const { mutate: PostV1PromSchMinAttDays } = usePostV1PromSchMinAttDays();

    const handleClose = () => resetModal(1);

    const handleSave = () => {
        if (day < 20 || day > 60) {
            showToast({
                string: t('attDaysRange'),
                type: 1
            })
            return;
        }
        PostV1PromSchMinAttDays({ gym_id: gym?.gymId ?? null, g_master_id: jwt?.sub ?? null, gym_min_att_days: day }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    qc.invalidateQueries({
                        queryKey: ['postV1DshbInfo'],
                    });
                    showToast({
                        string: t('saveAtt'),
                        type: 0
                    })
                    resetModal(1);
                    return;
                }
                showToast({
                    string: String(res?.data?.message),
                    type: 1
                })
            },
            onError: () => {
                showToast({
                    string: t('failAtt'),
                    type: 1
                })
            }
        });
    }

    return <>
        <Modal.Body className='custom_popup'>
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                onClick={handleClose}
            >
                <img
                    alt=""
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>

            <div className='custom_popup_body'>
                <h2 className='mb-0'>
                    {t('setAttDays')}
                </h2>

                <div className='custom_popup_detail_text'>
                    <p> {t('setAttDaysComment1')} <br />
                        {t('setAttDaysComment2')} <br />
                        {t('setAttDaysComment3')} </p>
                </div>
                <div className='custom_popup_info_with_btn'>
                    <p> {t('minAttStandard')} <input className='all_btn d-inline-flex' onChange={(e) => setDay(Number(e.target.value))} defaultValue={GYM_MIN_ATT_DAYS} /> {t('days')} </p>
                </div>

                <div className='custom_table_btn pt-0'>
                    <button className='all_btn blue_btn width_95' onClick={handleSave}> {t('saveButt3')} </button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default SetDayModal;