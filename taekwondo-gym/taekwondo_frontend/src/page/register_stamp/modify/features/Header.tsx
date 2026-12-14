import { useEffect, useState } from 'react';
import { PostV1MyAdmSelectForm } from '../../../../interface/account';
import { PostV1MySelectForm } from '../../../../interface/master_management';
import { useTranslation } from 'react-i18next';

const url = import.meta.env.VITE_URL_PATH;

const Header = ({ img, postV1MySelect, postV1MyAdmSelect }: { img: Blob | null; postV1MySelect: PostV1MySelectForm; postV1MyAdmSelect: PostV1MyAdmSelectForm | null; }) => {

    const { t } = useTranslation();
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!img) {
            setPreviewUrl(null);
            return;
        }

        if (typeof img === 'string') {
            // 문자열이면 그대로 사용
            setPreviewUrl(img);
        } else if (img instanceof Blob) {
            // Blob이면 URL 생성
            const objectUrl = URL.createObjectURL(img);
            setPreviewUrl(objectUrl);

            return () => {
                URL.revokeObjectURL(objectUrl); // 메모리 해제
            };
        } else {
            console.warn('지원하지 않는 이미지 타입입니다:', img);
            setPreviewUrl(null);
        }
    }, [img]);

    return <>
        <div className="blue_top">
            <div className="content_wrapper_top">
                <div className="title">
                    {previewUrl ? (
                        <img src={previewUrl} alt="User" />
                    ) : (
                        <img
                            src={`${url}/assets/icons/jodo_img_circle.png`}
                            alt="Default"
                        />
                    )}
                    {t('hello')} {postV1MyAdmSelect?.info?.[0]?.GYM_ADM_LAST_NM ? postV1MyAdmSelect?.info?.[0]?.GYM_ADM_LAST_NM : postV1MySelect?.info?.G_MASTER_LAST_NM}
                    {postV1MyAdmSelect?.info?.[0]?.GYM_ADM_FRST_NM ? t("userNameWithSuffix", { name: postV1MyAdmSelect?.info?.[0]?.GYM_ADM_FRST_NM }) : t("userNameWithSuffix", { name: postV1MySelect?.info?.G_MASTER_FRST_NM })}
                </div>
                <ul>
                    <li>
                        <img src={`${url}/assets/icons/icon_b1.png`} alt="" />
                        <div>{t('superAdmin')}<span>
                            {postV1MyAdmSelect?.info?.[0]?.GYM_ADM_LAST_NM ?
                                postV1MyAdmSelect?.info?.[0]?.GYM_ADM_LAST_NM
                                : postV1MySelect?.info?.G_MASTER_LAST_NM}
                            {postV1MyAdmSelect?.info?.[0]?.GYM_ADM_FRST_NM
                                ? postV1MyAdmSelect?.info?.[0]?.GYM_ADM_FRST_NM :
                                postV1MySelect?.info?.G_MASTER_FRST_NM}
                        </span></div>
                    </li>
                    <li>
                        <img src={`${url}/assets/icons/icon_b2.png`} alt="" />
                        <div>{t('phoneLabel2')}<span>{postV1MyAdmSelect?.info?.[0]?.GYM_ADM_MBL ? postV1MyAdmSelect?.info?.[0]?.GYM_ADM_MBL : postV1MySelect?.info?.G_MASTER_TELNO}</span></div>
                    </li>
                    <li>
                        <img src={`${url}/assets/icons/icon_b3.png`} alt="" />
                        <div>{t('loginEmail')}<span>{postV1MyAdmSelect ? localStorage.getItem('t-nectEmail') : postV1MySelect?.info?.G_MASTER_EML}</span></div>
                    </li>
                </ul>
            </div>
        </div>
    </>
}

export default Header;