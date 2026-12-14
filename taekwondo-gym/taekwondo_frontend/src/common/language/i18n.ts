import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import koError from './locales/ko/koError.json';
import enError from './locales/en/enError.json';
import koCommon from './locales/ko/koCommon.json';
import enCommon from './locales/en/enCommon.json';

i18n
    .use(LanguageDetector) // 🔹 언어 감지기 추가
    .use(initReactI18next)
    .init({
        resources: {
            ko: {
                translation: koCommon,
                error: koError,
            },
            en: {
                translation: enCommon,
                error: enError,
            },
        },
        fallbackLng: 'ko', // 🔹 언어 감지 실패 시 기본값
        defaultNS: 'translation',      // 기본은 전역 텍스트
        ns: ['translation', 'error'],   // 사용할 네임스페이스 목록
        interpolation: {
            escapeValue: false, // 🔹 React에서는 escape 안 해도 안전
        },
        detection: {
            // 🔹 언어 감지 순서와 저장 위치
            order: ['localStorage', 'navigator'],
            caches: ['localStorage'], // localStorage 에 저장하여 새로고침해도 유지됨
        },
    });

export default i18n;
