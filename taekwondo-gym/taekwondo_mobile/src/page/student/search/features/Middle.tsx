import { useModal } from '../../../../common/hooks/useModal';
import RegisterModal from '../../mod/RegisterModal';
import { useGetV1CommonGymStudentExcelFile } from '../../../../hooks/common/useGetV1CommonGymStudentExcelFile';
import { usePostV1StudentCreateExcel } from '../../../../hooks/student_management/usePostV1StudentCreateExcel';
import { gymInfo, jwtInfo, showToastAtom } from '../../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import FailRegisterStudent from '../../mod/FailRegisterStudent';
import { GetV1CommonNationCodeForm } from '../../../../interface/common';

const Middle = ({ getV1CommonNationCode }: { getV1CommonNationCode: GetV1CommonNationCodeForm[] }) => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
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
            link.download = '도장_수련생_일괄등록.xlsx';
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            showToast({
                string: '양식이 성공적으로 다운로드되었습니다.\n다운로드 폴더에서 파일을 확인하신 후, 양식에 맞춰 수련생 정보를 작성해 주세요.\n작성 완료 후, [수련생 일괄 등록] 메뉴에서 업로드하시면 됩니다.',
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
                    string: '파일 용량은 30MB 이하만 업로드할 수 있습니다.',
                    type: 1, // 오류
                });
                return;
            }

            postV1StudentCreateExcel({ gym_id: gym?.gymId || null, g_master_id: jwt?.sub || null, gym_student_excel_file: file }, {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) {
                        showToast({
                            string: '수련생 등록에 성공하였습니다.',
                            type: 0,
                        });
                        return;
                    }
                    handleModal({
                        isOpen: true,
                        noHeader: true,
                        className: 'failed_trainee_reistration_popup',
                        modalSize: 'lg',
                        contents: <FailRegisterStudent />,
                        type: ''
                    });
                },
                onError: () => {
                    handleModal({
                        isOpen: true,
                        noHeader: true,
                        className: 'failed_trainee_reistration_popup',
                        modalSize: 'lg',
                        contents: <FailRegisterStudent />,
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

    return (
        <div className='table_action'>
            <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center gap-2">
                    <div className="table_action_btn width_127 custom-button" style={{ cursor: 'pointer' }} onClick={handleDownload}>
                        <span className='fw-700 line_height d-block' >액셀 양식 받기</span>
                    </div>
                    <div className="table_action_btn width_141 custom-button" style={{ cursor: 'pointer' }} onClick={handleAllRegister}>
                        <span className='fw-700 line_height d-block' >수련생 일괄 등록</span>
                    </div>
                </div>
                <div>
                    <button className="all_btn blue_btn" onClick={handleRegister}>
                        수련생 등록
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Middle;