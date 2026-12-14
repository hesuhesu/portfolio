import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../../../common/hooks/useModal';
import { GymUserInfo } from '../../../interface/student_management';
import { usePutV1TaekwondoAtt } from '../../../hooks/qr_api/usePutV1TaekwondoAtt';
import dayjs from 'dayjs';
import { gymInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import QRCodeSVG from '../../../common/components/qr_code/QRCodeSVG';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

const QRModal = ({ item }: { item: GymUserInfo }) => {

    const { t } = useTranslation();

    const gym = useAtomValue(gymInfo);
    const { resetModal } = useModal();
    const printRef = useRef<HTMLDivElement>(null);
    // const { mutate: putV1TaekwondoAtt } = usePutV1TaekwondoAtt(t('attendanceCompleted'));

    const handleAtt = () => {
        if (!gym?.gymId) return;
        // putV1TaekwondoAtt({
        //     gym_id: gym.gymId,
        //     user_id: item.USER_ID,
        //     att_type: 'A',
        //     qr_dt: dayjs().format('YYYY-MM-DD HH:mm:ss'),
        // }, {
        //     onSuccess: (res) => {
        //         if (Number(res?.data?.code) === 1000) {
        //             resetModal(1);
        //             return;
        //         }
        //     }
        // });
        if (!printRef.current) return;
        const svgElement = printRef.current.querySelector('svg');
        if (!svgElement) return;

        const svgData = new XMLSerializer().serializeToString(svgElement);
        const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `qr_code_${item.USER_ID}.svg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    const handlePrint = () => {
        const qrData = JSON.stringify({
            gym_id: gym?.gymId,
            user_id: item.USER_ID,
            att_type: 'A',
            qr_dt: dayjs().format('YYYY-MM-DD HH:mm:ss'),
        });

        // 새 창 생성
        const printWindow = window.open('', '_blank', 'width=400,height=400');

        if (printWindow) {
            const titleText = t('printAttendanceQR');
            printWindow.document.write(`
                <html>
                    <head>
                    <title>${titleText}</title>
                    </head>
                    <body style="display: flex; justify-content: center; align-items: center; height: 100vh;">
                    <div id="qr"></div>
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
                    <script>
                        const qr = new QRCode(document.getElementById("qr"), {
                        text: ${JSON.stringify(qrData)},
                        width: 200,
                        height: 200
                        });

                        setTimeout(() => {
                        window.print();
                        window.onafterprint = () => window.close();
                        }, 500);
                    </script>
                    </body>
                </html>
            `);
            printWindow.document.close();
        }
    };

    const handleClose = () => resetModal(1);

    return (
        <>
            {/*
        <div className='confirmation_alert'>
            <Modal className="modal_alert" show={show} onHide={onClose} centered>
                <Modal.Body className='p-5'>
                    <button
                        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                        onClick={onClose}
                    >
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                        />
                    </button>
                    <div className="modal_alert_wrap text-center h-auto">
                        <h3 className='mb-0'>출석 QR 코드</h3>
                        <div className='modal_alert_img'>

                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/qr_scan_icon.png`}
                            />
                        </div>
                        <div className="btn_wrapper d-flex justify-content-center gap-2 mt-3">
                            <button className="all_btn light_blue_btn width_92 ">인쇄하기</button>
                            <button className="all_btn blue_btn width_118">QR 저장하기</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
        * */}
            <Modal.Body className='p-5'>
                <button
                    className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                    onClick={handleClose}
                >
                    <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                </button>
                <div className="modal_alert_wrap text-center h-auto">
                    <h3 className='mb-0'> {t('attendanceQRCode')} </h3>
                    <div className='modal_alert_img' ref={printRef}>
                        {/* <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/qr_scan_icon.png`}
                        /> */}
                        <QRCodeSVG
                            mode="text"
                            data={JSON.stringify({
                                gym_id: gym?.gymId,
                                user_id: item.USER_ID,
                                att_type: 'A'
                            })}
                            size={80}
                        />
                    </div>
                    <div className="btn_wrapper d-flex justify-content-center gap-2 mt-3">
                        <button className="all_btn light_blue_btn width_92 " onClick={handlePrint}> {t('printButt')} </button>
                        <button className="all_btn blue_btn width_118" onClick={handleAtt}> {t('qrSaveButt')} </button>
                    </div>
                </div>
            </Modal.Body>
        </>
    );
}

export default QRModal;
