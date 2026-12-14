import { Modal } from "react-bootstrap";
import { useModal } from "../../../common/hooks/useModal";
import { useTranslation } from 'react-i18next';

const FailRegisterStudent = ({ string }: { string: string }) => {

    const { t } = useTranslation();

    const { resetModal } = useModal();

    const handleClose = () => resetModal(1);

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
                <h2 className='mb-0'>{t('studentRegisterFailList')}</h2>
                <div className='custom_popup_detail_text' style={{ marginBottom: '0' }}>
                    <p>
                        {t('studentRegisterFailReason')} <br />
                        [{string}]<br />
                    </p>
                </div>
                {/* <div className='table_list custom_popup_table p-0'>
                    <table className="table align-middle text-center mb-0">
                        <thead className='table-light table_head'>
                            <tr className='thead_tr'>
                                <th>No</th>
                                <th>수련생명</th>
                                <th>등록 실패 사유</th>
                            </tr>
                        </thead>
                        <tbody className='table_body'>
                            <tr>
                                <td>1</td>
                                <td>Johnny Barbara</td>
                                <td>error missing email</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>이한나</td>
                                <td>error duplicate email</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>송지원</td>
                                <td>error missing phone number</td>
                            </tr>
                        </tbody>
                    </table>
                </div> */}

                <div className='custom_table_btn'>
                    <button className='all_btn blue_btn width_64' onClick={handleClose}>{t('confirmButt')}</button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default FailRegisterStudent;