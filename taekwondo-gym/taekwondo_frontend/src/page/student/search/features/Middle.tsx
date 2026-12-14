import { useModal } from '../../../../common/hooks/useModal';
import RegisterModal from '../../mod/RegisterModal';
import SendCodeModal from '../../mod/SendCodeModal';
import { useGetV1CommonGymStudentExcelFile } from '../../../../hooks/common/useGetV1CommonGymStudentExcelFile';
import { usePostV1StudentCreateExcel } from '../../../../hooks/student_management/usePostV1StudentCreateExcel';
import { gymInfo, jwtInfo, showToastAtom } from '../../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import FailRegisterStudent from '../../mod/FailRegisterStudent';
import { GetV1CommonNationCodeForm } from '../../../../interface/common';
import { useQueryClient } from '@tanstack/react-query';
import { getErrorMessage } from '../../../../common/utils/getErrorMessage';
import { useTranslation } from 'react-i18next';
import { PostV1StudentSelectForm } from '../../../../interface/student_management';

const Middle = ({
    getV1CommonNationCode,
    data
}: {
    getV1CommonNationCode: GetV1CommonNationCodeForm[];
    data: PostV1StudentSelectForm | null;
}) => {

    const { t } = useTranslation();

    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const qc = useQueryClient();
    const { handleModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const { refetch } = useGetV1CommonGymStudentExcelFile();
    const { mutate: postV1StudentCreateExcel } = usePostV1StudentCreateExcel();

    const handleDownload = async () => {
        try {
            const { data: response } = await refetch(); // AxiosResponse<Blob>
            if (!response || !response.data) return;

            const blob = new Blob([response.data], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${t('bulkStudentUpload')}.xlsx`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            showToast({
                string: t('templateDownloadSuccess'),
                type: 0,
                delay: 5000
            })
        } catch (error) {
            console.error('엑셀 다운로드 실패:', error);
            return;
        }
    };


    const handleAllRegister = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.xlsx,.xls';
        input.onchange = () => {
            const file = input.files?.[0];
            if (!file) return;

            if (file.size > 30 * 1024 * 1024) { // 30MB 초과
                showToast({
                    string: t('fileSizeLimit30MB'),
                    type: 1, // 오류
                });
                return;
            }

            postV1StudentCreateExcel({ gym_id: gym?.gymId || null, g_master_id: jwt?.sub || null, gym_student_excel_file: file }, {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) {
                        qc.invalidateQueries({
                            queryKey: ['postV1StudentSelectAll'],
                        });
                        showToast({
                            string: t('stdRegisterSuccess'),
                            type: 0,
                        });
                        return;
                    }
                    handleModal({
                        isOpen: true,
                        noHeader: true,
                        className: 'failed_trainee_reistration_popup',
                        modalSize: 'lg',
                        contents: <FailRegisterStudent string={getErrorMessage(res?.data?.code)} />,
                        type: ''
                    });
                },
                onError: () => {
                    handleModal({
                        isOpen: true,
                        noHeader: true,
                        className: 'failed_trainee_reistration_popup',
                        modalSize: 'lg',
                        contents: <FailRegisterStudent string={t('unknownError')} />,
                        type: ''
                    });
                },
            });
        };
        input.click();
    };


    const handleRegister = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'lg',
            className: 'custom_poup_main',
            contents: <RegisterModal getV1CommonNationCode={getV1CommonNationCode} />,
            type: '',
        })
    }

    const handleSendCode = () => {
        const inviteTargets = data?.info?.filter((item) => item.GYM_USER_SRVC_STTS !== 'B') || [];
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'sm',
            className: 'custom_poup_main',
            contents: <SendCodeModal targetList={inviteTargets} />,
            type: '',
        })
    }


    return (
        <div className='table_action'>
            <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center gap-2">
                    <div className="table_action_btn width_127 custom-button" style={{ cursor: 'pointer' }} onClick={handleDownload}>
                        <span className='fw-700 line_height d-block' >{t('downloadExcelForm')}</span>
                    </div>
                    <div className="table_action_btn width_141 custom-button" style={{ cursor: 'pointer' }} onClick={handleAllRegister}>
                        <span className='fw-700 line_height d-block' >{t('registerStdAll')}</span>
                    </div>

                </div>
                <div className="flex align-items-center gap-5">
                    <div
                        className="table_action_btn width_141 custom-button"
                        style={{
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        onClick={handleSendCode}
                    >
                        <span className="fw-700 line_height d-block">
                            {t('bulkInviteAll')}
                        </span>
                    </div>
                    <button className="all_btn blue_btn" onClick={handleRegister}>
                        {t('registerStd')}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Middle;