// QRCodeSmart.tsx
import React, { useMemo } from 'react';
import QRCode from 'react-qr-code';
import { useTranslation } from 'react-i18next';

type QRMode = 'text' | 'url' | 'wifi' | 'vcard' | 'json';

interface QRCodeSmartProps {
    mode: QRMode;
    data: any;
    size?: number;
}

const QRCodeSVG: React.FC<QRCodeSmartProps> = ({ mode, data, size = 128 }) => {
    const { t } = useTranslation();

    const qrValue = useMemo(() => {
        switch (mode) {
            case 'text':
                return String(data);
            case 'url':
                return String(data);
            case 'wifi':
                const { ssid, password, type } = data;
                return `WIFI:T:${type ?? 'WPA'};S:${ssid};P:${password};;`;
            case 'vcard':
                const { name, tel, email } = data;
                return `BEGIN:VCARD\nVERSION:3.0\nN:${name}\nTEL:${tel}\nEMAIL:${email}\nEND:VCARD`;
            case 'json':
                return JSON.stringify(data);
            default:
                return '';
        }
    }, [mode, data]);

    return (
        <div style={{ height: size, width: size }} >
            {qrValue ? (
                <QRCode value={qrValue} size={size} />
            ) : (
                <p> {t('noValidQRData')} </p>
            )}
        </div>
    );
};

export default QRCodeSVG;