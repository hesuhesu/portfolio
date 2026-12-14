
import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal"
import { PostV1PromSystemListFormItem } from '../../../../interface/stamp_advancement_management';
import { showToastAtom } from "../../../../common/state";
import { useSetAtom } from "jotai";
import { postV1PromSystemDeleteApi } from "../../../../api/stamp_advancement_management";
import { useQueryClient } from "@tanstack/react-query";
import { usePostV1PromSystemDelete } from "../../../../hooks/stamp_advancement_management/usePostV1PromSystemDelete";
import { useTranslation } from 'react-i18next';

const DeleteLevelModal = ({
    item,
    checkedList,
    setCheckedList
}: {
    item?: PostV1PromSystemListFormItem;
    checkedList?: PostV1PromSystemListFormItem[];
    setCheckedList: React.Dispatch<React.SetStateAction<PostV1PromSystemListFormItem[]>>;
}) => {

    const { t } = useTranslation();

    const qc = useQueryClient();
    const { resetModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const { mutate: postV1PromSystemDelete } = usePostV1PromSystemDelete();

    const handleClose = () => resetModal(1);

    const handleDelete = () => {
        if (item) {
            postV1PromSystemDelete({ gym_id: item.GYM_ID, g_master_id: item.G_MASTER_ID, bdg_seq: item.BDG_SEQ, system_seq: item.SYSTEM_SEQ }, {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) {
                        qc.invalidateQueries({
                            queryKey: ['postV1PromSystemList'],
                        });
                        showToast({
                            string: t('systemDeleted'),
                            type: 0
                        });
                        setCheckedList((prev) =>
                            prev.filter((x) => x.SYSTEM_SEQ !== item.SYSTEM_SEQ)
                        );
                        resetModal(1);
                        return;
                    }
                    showToast({
                        string: String(res?.data?.message),
                        type: 1
                    });
                },
                onError: () => {
                    showToast({
                        string: t('systemDeleteFailed'),
                        type: 1
                    });
                }
            })
        }
        else if (checkedList) {
            (async () => {
                const successSeqs: number[] = [];

                for (const item of checkedList) {
                    await new Promise<void>((resolve) => {
                        postV1PromSystemDelete(
                            {
                                gym_id: item.GYM_ID,
                                g_master_id: item.G_MASTER_ID,
                                bdg_seq: item.BDG_SEQ,
                                system_seq: item.SYSTEM_SEQ,
                            },
                            {
                                onSuccess: (res) => {
                                    if (Number(res?.data?.code) === 1000) {
                                        successSeqs.push(item.SYSTEM_SEQ);
                                    }
                                    resolve();
                                },
                                onError: () => resolve(),
                            }
                        );
                    });
                }

                if (successSeqs.length > 0) {
                    setCheckedList((prev) =>
                        prev.filter((x) => !successSeqs.includes(x.SYSTEM_SEQ))
                    );
                    qc.invalidateQueries({ queryKey: ['postV1PromSystemList'] });
                    showToast({
                        string: t('systemDeleted'),
                        type: 0,
                    });
                    resetModal(1);
                }
            })();
        }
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
                    {t('systemDeleteComment1')} <br />
                    {t('systemDeleteComment2')}
                </h2>
                <div className='custom_table_btn pt-0'>
                    <button className='all_btn light_blue_btn width_64' onClick={handleClose}> {t('cancelButt')} </button>
                    <button className='all_btn blue_btn width_95 ml10' onClick={handleDelete}> {t('delButt2')} </button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default DeleteLevelModal;