import { FormProvider, useForm, set } from 'react-hook-form';
import { usePostV1MySelect } from '../../../hooks/master_management/usePostV1MySelect';
import { globalLoadingAtom, gymInfo, jwtInfo, showToastAtom } from '../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import List from "./features/List";
import Header from "./features/Header";
import { defaultPostV1GymCreateApiForm, PostV1GymCreateApiForm } from '../../../interface/stamp_admin_management';
import { usePostV1GymCreate } from '../../../hooks/stamp_admin_management/usePostV1GymCreate';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { parseJsonData } from '../../../common/utils/parseJsonData';
import { requiredFieldCreateLabels } from '../../../common/utils/requiredFieldLabels';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetV1GymGymInfoImageViewLogo } from '../../../hooks/stamp_admin_management/useGetV1GymGymInfoImageView';

const Create = () => {

    const { t } = useTranslation();

    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const setGlobalLoading = useSetAtom(globalLoadingAtom);
    const { goToNavigation } = useGoToNavigation();
    const [error, setError] = useState<boolean>(false);
    const [passBizReg, setPassBizReg] = useState<boolean>(false);
    const showToast = useSetAtom(showToastAtom);

    const [logoParams, setLogoParams] = useState({ gym_id: gym?.gymId || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'A' });

    const email = localStorage.getItem('t-nectEmail');
    const { data: logoImg } = useGetV1GymGymInfoImageViewLogo(logoParams);
    const { data: postV1MySelect } = usePostV1MySelect({ g_master_id: jwt?.sub || null, g_master_eml: email || null });
    const { mutate: postV1GymCreate } = usePostV1GymCreate();
    const form = useForm<PostV1GymCreateApiForm>({ defaultValues: defaultPostV1GymCreateApiForm });

    useEffect(() => {
        if (!gym) return;
        setLogoParams({
            gym_id: gym?.gymId || null,
            g_master_id: jwt?.sub || null,
            gym_img_gbn: 'A'
        });
    }, [gym])

    const getJpgFromSvg = (
        svgElement: SVGSVGElement,
        targetWidth = 2480, // A4 300DPI 기준
        targetHeight = 3508
    ): Promise<File> => {
        return new Promise((resolve, reject) => {
            const serializer = new XMLSerializer();
            const svgString = serializer.serializeToString(svgElement);
            const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
            const url = URL.createObjectURL(svgBlob);

            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                canvas.width = targetWidth;
                canvas.height = targetHeight;

                const ctx = canvas.getContext("2d");
                if (!ctx) return reject(new Error("Canvas context error"));

                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // SVG 원본 비율을 유지하면서 중앙에 그리기
                const ratio = Math.min(targetWidth / img.width, targetHeight / img.height);
                const newWidth = img.width * ratio;
                const newHeight = img.height * ratio;
                const offsetX = (targetWidth - newWidth) / 2;
                const offsetY = (targetHeight - newHeight) / 2;

                ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);

                canvas.toBlob(blob => {
                    if (blob) {
                        const file = new File([blob], "preview.jpg", { type: "image/jpeg" });
                        resolve(file);
                    } else {
                        reject(new Error("Blob 생성 실패"));
                    }
                }, "image/jpeg", 0.95);
            };
            img.onerror = () => reject(new Error("이미지 로딩 실패"));
            img.src = url;
        });
    };

    const getSvgFile = (svgElement: SVGSVGElement): File => {
        const serializer = new XMLSerializer();
        const svgString = serializer.serializeToString(svgElement);
        const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
        return new File([svgBlob], "preview.svg", { type: "image/svg+xml" });
    };

    const exportAndDownloadSvgFile = (svgElement: SVGSVGElement): File => {
        const serializer = new XMLSerializer();
        const svgString = serializer.serializeToString(svgElement);
        const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
        const file = new File([svgBlob], "preview.svg", { type: "image/svg+xml" });

        // 다운로드 처리
        const url = URL.createObjectURL(svgBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "preview.svg";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        return file;
    };

    const onSubmit = async (data: PostV1GymCreateApiForm) => {
        // if (!data?.gym_zip_code && data?.gym_addr) {
        //     showToast({
        //         string: '해당 도장 주소는 우편번호 검색 시 정보가 없습니다.',
        //         type: 1
        //     })
        //     return;
        // }
        // else if (!data?.gym_biz_reg) {
        //     showToast({
        //         string: '사업자 등록번호 인증을 마무리 후 도장 등록을 진행해주세요.',
        //         type: 1
        //     })
        //     return;
        // }

        // 모든 필수 항목 누락 검사
        console.log("data : ", data);
        const missingFields: string[] = [];

        for (const key of Object.keys(requiredFieldCreateLabels)) {
            if (key === 'g_master_id' || key === 'gym_daddr' || key === 'gym_info') continue; // g_master_id는 jwt에서 가져오므로 제외, gym_biz_reg는 인증 후에만 값이 들어감
            const value = (data as any)[key];
            if (
                value === '' ||
                value === null ||
                value === undefined ||
                (typeof value === 'object' && !(value instanceof File) && Object.keys(value).length === 0) ||
                (value instanceof File && value.size === 0)
            ) {
                missingFields.push(t(requiredFieldCreateLabels[key]));
            }
        }

        if (!data?.gym_biz_reg) {
            showToast({
                string: t('authBeforeGymRegister'),
                type: 1
            });
            setError(true);
            return;
        };
        if (!passBizReg) {
            showToast({
                string: t('authBeforeGymRegister'),
                type: 1
            });
            setError(true)
            return;
        };

        if (missingFields.length > 0) {
            showToast({
                string: t("missingRequiredFields", { fields: missingFields.join(", ") }),
                type: 1,
                delay: 10000
            });
            return;
        }

        const svgElement = document.getElementById("my-svg-preview") as SVGSVGElement | null;
        if (!svgElement) return;

        setGlobalLoading(true);
        try {
            const jpgFile = await getJpgFromSvg(svgElement);
            // const svgFile = getSvgFile(svgElement);
            postV1GymCreate({ ...data, g_master_id: String(jwt?.sub), gym_pdf_bg_file: jpgFile, }, {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) {
                        console.log("gym 개수 : ", parseJsonData(postV1MySelect?.info?.GYM_LIST, [
                            "GYM_ID",
                            "GYM_NAME",
                            "GYM_BIZ_REG",
                            "GYM_SRVC_STTS",
                        ])?.length);
                        if (parseJsonData(postV1MySelect?.info?.GYM_LIST, [
                            "GYM_ID",
                            "GYM_NAME",
                            "GYM_BIZ_REG",
                            "GYM_SRVC_STTS",
                        ])?.length === 0) { // 최초 생성일 때
                            goToNavigation('register_stamp/create/success', { state: data?.gym_name }, true);
                            return;
                        }
                        // 이후 도장을 추가 생성할 때
                        goToNavigation('register_stamp/modify/success', { state: data?.gym_name }, true);
                        return;
                    }
                },
                onSettled: () => {
                    setGlobalLoading(false);
                }
            });
        }
        catch (error) {
            setGlobalLoading(false);
            showToast({
                string: t('pdfBgCreateFailed'),
                type: 1
            });
        }
    }

    return (
        <FormProvider {...form}>
            <div className="body-box">
                <Header img={logoImg || null} postV1MySelect={postV1MySelect} />
                <List onSubmit={onSubmit} error={error} setError={setError} passBizReg={passBizReg} setPassBizReg={setPassBizReg} />
            </div>
        </FormProvider>
    )
}

export default Create;