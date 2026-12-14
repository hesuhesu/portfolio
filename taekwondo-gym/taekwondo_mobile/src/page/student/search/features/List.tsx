import styles from '../InitialStampSetting.module.css';
import { GymUserInfo, PostV1StudentSelectForm } from '../../../../interface/student_management';
import { useModal } from '../../../../common/hooks/useModal';
import QRModal from '../../mod/QRModal';
import InviteModal from '../../mod/InviteModal';
import AttendanceManagementModal from '../../mod/AttendanceManagementModal';
import DetailModal from '../../mod/DetailModal';
import { replaceSubstring } from '../../../../common/utils/replaceSubstring';
import { GetV1CommonNationCodeForm } from '../../../../interface/common';

const List = ({
    data,
    getV1CommonNationCode,
    photoQueries,
}: {
    data: PostV1StudentSelectForm | null;
    getV1CommonNationCode: GetV1CommonNationCodeForm[];
    photoQueries: any;
}) => {
    const { handleModal } = useModal();

    // show innvite confirmation popup  

    const handleQR = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'modal_alert',
            contents: <QRModal />,
            type: '',
        })
    }

    const handleInvite = (name: string, phoneNumber: string) => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'invite_confirmation_alert',
            contents: <InviteModal name={name} phoneNumber={phoneNumber} />,
            type: '',
        })
    }

    const handleAttendanceManagement = (item: GymUserInfo) => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'view_details_popup',
            contents: <AttendanceManagementModal item={item} />,
            type: '',
        })
    }

    const handleDetail = (id: string) => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'lg',
            className: 'custom_poup_main',
            contents: <DetailModal id={id} getV1CommonNationCode={getV1CommonNationCode} />,
            type: '',
            depth: 1,
        })
    }

    return (
        // color_gray50, color_blue, color_red
        <div className='table_list'>
            {data?.info && data.info.length > 0 ?
                <table className="table align-middle text-center">
                    <thead className='table-light table_head'>
                        <tr className='thead_tr'>
                            <th>사진</th>
                            <th>이름</th>
                            <th style={{ width: '180px' }}>품계</th>
                            <th>입관일</th>
                            <th>상태</th>
                            <th style={{ width: '120px' }}>출석 QR</th>
                            <th style={{ width: '120px' }}>출석 관리</th>
                            <th>앱 초대하기</th>
                            <th>상세보기</th>
                        </tr>
                    </thead>
                    <tbody className='table_body'>
                        {data?.info?.map((item) => {
                            const query = photoQueries.find(
                                (q: any) => q.data?.studentId === item.STUDENT_ID
                            );
                            const blobUrl = query?.data?.blob ? URL.createObjectURL(query.data.blob) : undefined;

                            return (
                                <tr>
                                    <td>
                                        {item.GYM_USER_IMG ? <img width="40" height="40" src={blobUrl} className="rounded-circle mx-auto d-block" alt="Nan image" style={{ objectFit: 'cover', width: '40px', height: '40px' }} /> : <img width="40" height="40" className="rounded-circle mx-auto d-block"
                                            alt=""
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                                        />}
                                    </td>
                                    <td>{item.GYM_USER_NAME}</td>
                                    <td>
                                        {String(item.GYM_USER_DAN) !== '0'
                                            && `${item.GYM_USER_DAN}단 `}
                                        {String(item.GYM_USER_POOM) !== '0'
                                            && `${item.GYM_USER_POOM}품 `}
                                        {String(item.GYM_USER_GEUB) !== '0'
                                            && `${item.GYM_USER_GEUB}급`}
                                    </td>
                                    <td>{replaceSubstring(item.GYM_USER_ENTRY_YMD, '-', '.')}</td>
                                    <td className={item.GYM_USER_SRVC_STTS === 'A' ? 'color_blue' : item.GYM_USER_SRVC_STTS === 'B' ? '' : item.GYM_USER_SRVC_STTS === 'C' ? 'color_gray50' : item.GYM_USER_SRVC_STTS === 'D' ? 'color_red' : ''}>
                                        {item.GYM_USER_SRVC_STTS === 'A' ? '수련생' : item.GYM_USER_SRVC_STTS === 'B' ? '추천생' : item.GYM_USER_SRVC_STTS === 'C' ? '휴관생' : item.GYM_USER_SRVC_STTS === 'D' ? '퇴관생' : ''}
                                    </td>
                                    <td>
                                        <button onClick={handleQR}>
                                            <img alt="#" width="24" height="24" className="mx-auto d-block"
                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/qr_scan_icon.png`}
                                            />
                                        </button>
                                    </td>
                                    <td>
                                        <div className='flex align-items-center justify-content-center'>
                                            <button className='list_circle_img calender_img' onClick={() => handleAttendanceManagement(item)}>
                                                <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                />
                                            </button>
                                        </div>
                                    </td>
                                    <td>
                                        <div className='flex align-items-center justify-content-center'>
                                            <button onClick={() => handleInvite(item.GYM_USER_NAME, item.GYM_USER_MBL)} className='list_circle_img me-2'>
                                                <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                                />
                                            </button>
                                            <button onClick={() => handleInvite(item.GYM_USER_NAME, item.GYM_USER_MBL)} className='list_circle_img'>
                                                <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                                />
                                            </button>
                                        </div>

                                    </td>
                                    <td>
                                        <button className="btn_xm" onClick={() => handleDetail(String(item.GYM_USER_SEQ))}>상세 보기</button>
                                    </td>
                                </tr>
                            )
                        })}

                        {/* 
                        앱 초대하기 비활성 형태

                        <td>
                                <div className='flex align-items-center justify-content-center'>
                                    <button className='list_circle_img me-2'>
                                        <img
                                            alt=""
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/blur_sms_icon.png`}
                                        />
                                    </button>
                                    <button className='list_circle_img'>
                                        <img
                                            alt=""
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/blur_phone_sms_icon.png`}
                                        />
                                    </button>
                                </div>
                            </td> */}

                    </tbody>
                </table>
                : <div
                    className="flex align-items-center justify-content-center py-5"
                    style={{ minHeight: 'calc(100vh - 410px)' }}
                >
                    <div className="is_ss_icon_content">
                        <div className={`${styles.is_ss_icon}`}>
                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/search_icon.png`}
                            />
                        </div>
                        <h4 className="mb-0">등록된 수련생이 없습니다.</h4>
                    </div>
                </div>}

        </div>
    )
}

export default List;