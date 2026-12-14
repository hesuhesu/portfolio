import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { usePostV1PromSchCreate } from "../../../../hooks/stamp_advancement_management/usePostV1PromSchCreate";
import { gymInfo, jwtInfo, showToastAtom, } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useTranslation } from 'react-i18next';


const DeleteScheduleModal = ({ dates }: { dates: string[] }) => {

    const { t } = useTranslation();

    // 승급 일정이 정상적으로 삭제되었습니다.
    const qc = useQueryClient();
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const showToast = useSetAtom(showToastAtom);
    const { resetModal } = useModal();
    const { mutate: postV1PromSchCreate } = usePostV1PromSchCreate();

    const handleCancel = () => resetModal(1);
    const handleDelete = () => {
        postV1PromSchCreate({ gym_id: gym?.gymId ?? null, g_master_id: jwt?.sub ?? null, prom_sch_ymd_list: dates }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    qc.invalidateQueries({
                        queryKey: ['postV1PromSchList'],
                    });
                    showToast({
                        string: t('promotionDateDeleted'),
                        type: 0
                    })
                    resetModal(1);
                    return;
                }
                else {
                    showToast({
                        string: `${res?.data?.message}`,
                        type: 1
                    })
                    resetModal(1);
                }
            },
            onError: () => {
                showToast({
                    string: t('promotionDateDeleteFailed'),
                    type: 1
                })
                resetModal(1);
            }
        })
    }

    return <>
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
                    {t('confirmDeleteSelectedDates1')} <br /> {t('confirmDeleteSelectedDates2')}
                </h2>

                <div className='custom_table_btn pt30'>
                    <button className='all_btn light_blue_btn width_64 height_46' onClick={handleCancel}> {t('cancelButt')} </button>
                    <button className='all_btn blue_btn width_64 height_46 ml10' onClick={handleDelete}> {t('delButt3')} </button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default DeleteScheduleModal;