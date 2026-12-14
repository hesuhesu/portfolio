import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { usePostV1PromSchCreate } from "../../../../hooks/stamp_advancement_management/usePostV1PromSchCreate";
import { gymInfo, jwtInfo, showToastAtom, } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { QueryCache, useQueryClient } from "@tanstack/react-query";

const DeleteScheduleModal = ({ date }: { date: string }) => {
    // 승급 일정이 정상적으로 삭제되었습니다.
    const qc = useQueryClient();
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const showToast = useSetAtom(showToastAtom);
    const { resetModal } = useModal();
    const { mutate: postV1PromSchCreate } = usePostV1PromSchCreate();

    const handleCancel = () => resetModal(1);
    const handleDelete = () => {
        postV1PromSchCreate({ gym_id: gym?.gymId ?? null, g_master_id: jwt?.sub ?? null, prom_sch_ymd_list: [date.slice(0, -2) + "00"] }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    qc.invalidateQueries({
                        queryKey: ['postV1PromSchList'],
                    });
                    showToast({
                        string: '해당하는 승급 날짜가 정상적으로 삭제되었습니다.',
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
                    string: '해당하는 승급 날짜 삭제에 실패하였습니다.',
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
                    선택 날짜 일정을 <br /> 삭제하시겠습니까?
                </h2>

                <div className='custom_table_btn pt30'>
                    <button className='all_btn light_blue_btn width_64 height_46' onClick={handleCancel}>취소</button>
                    <button className='all_btn blue_btn width_64 height_46 ml10' onClick={handleDelete}>삭제</button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default DeleteScheduleModal;