import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../../../common/hooks/useModal';
import { showToastAtom } from '../../../common/state';
import { useSetAtom } from 'jotai';
import { PostV1StudentSelectForm } from '../../../interface/student_management';
import { useQueryClient } from '@tanstack/react-query';
import { usePostV1StudentDelete } from '../../../hooks/student_management/usePostV1StudentDelete';
import { useTranslation } from 'react-i18next';

const DeleteStudent = ({ postV1StudentSelect, previewUrl }: { postV1StudentSelect: PostV1StudentSelectForm; previewUrl: string | null }) => {

    const { t } = useTranslation();

    const qc = useQueryClient();
    const showToast = useSetAtom(showToastAtom);
    const { resetModal } = useModal();
    const { mutate: postV1StudentDelete } = usePostV1StudentDelete();

    const handleCancel = () => resetModal(2);

    const handleDelete = () => { // useMutate 에 qc -> useQueryClient 로 데이터 갱신하기.
        postV1StudentDelete({ gym_id: postV1StudentSelect?.info?.[0]?.GYM_ID, g_master_id: postV1StudentSelect?.info?.[0]?.G_MASTER_ID, gym_user_seq: postV1StudentSelect?.info?.[0]?.GYM_USER_SEQ }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    qc.invalidateQueries({
                        queryKey: ['postV1StudentSelectAll'],
                    });
                    showToast({
                        string: t('studentDeleted', { userName: postV1StudentSelect?.info?.[0]?.GYM_USER_NAME }),
                        type: 1,
                    });
                    resetModal(2);
                    resetModal(1);
                    return;
                }
                showToast({
                    string: String(t(res?.data?.code, { ns: 'error' })),
                    type: 1,
                });
            },
            onError: () => {
                showToast({
                    string: t('studentDeleteFailed', { userName: postV1StudentSelect?.info?.[0]?.GYM_USER_NAME }),
                    type: 1,
                });
            }
        })

    }

    return (
        <Modal.Body className="position-relative">
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3 delete_trainee_close_btn"
                onClick={handleCancel}
            >
                <img
                    alt=""
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>
            <div className="delete_trainee_content">
                <div className='delete_trainee_content_header'>
                    <h2 className='mb-0'> {t('deleteStudent')} </h2>
                    <p className='mb-0'> {t('confirmDeleteStudent')} </p>
                </div>

                <div className='delete_trainee_content_body'>
                    <div className='delete_trainee_img'>
                        {previewUrl ? <img alt="" src={previewUrl} /> :
                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                            />}
                    </div>
                    <div className='delete_trainee_form'>
                        <div className="row pb24">
                            <div className="col-12 col-md-12">
                                <div className="form_row">
                                    <label className="form-label pb10 mb-0"> {t('stdName')} </label>
                                    <input type="text" className='form-control bg_gray2' value={postV1StudentSelect?.info?.[0]?.GYM_USER_NAME} />
                                </div>
                            </div>
                        </div>
                        <div className="row pb30">
                            <div className="col-12 col-md-12">
                                <div className="form_row">
                                    <label className="form-label pb10 mb-0"> {t('birthDayLabel')} </label>
                                    <input type="text" className='form-control bg_gray2' value={postV1StudentSelect?.info?.[0]?.GYM_USER_BRTH_YMD} />
                                </div>
                            </div>
                        </div>

                        <div className='row'>
                            <div className='d-flex align-items-center justify-content-center gap-2'>
                                <button className='all_btn light_blue_btn width_64' onClick={handleCancel}> {t('cancelButt')} </button>
                                <button className='all_btn blue_btn width_92' onClick={handleDelete}> {t('delButt')} </button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </Modal.Body>
    );
}

export default DeleteStudent;
