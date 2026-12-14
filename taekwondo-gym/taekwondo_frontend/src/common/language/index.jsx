import React, {useEffect, useState, useRef }from 'react';
import clsx from 'clsx';
import i18n from './i18n';
import { useTranslation } from 'react-i18next';

const languages = [
    {
        lang: 'ko',
        name: '한국어',
        flag: '/assets/icons/south-korea.svg',
    },
    {
        lang: 'en',
        name: 'English',
        flag: '/assets/icons/united-states.svg',
    },
];

function Languages() {
    const { i18n: i18nInstance } = useTranslation();
    const currentLang = i18nInstance.language;
    const currentLanguage = languages.find((l) => l.lang === currentLang) || languages[0];

    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    const toggleDropdown = () => setOpen((prev) => !prev);

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang);
        localStorage.setItem('i18nextLng', lang);
        setOpen(false);
    };

    return (
        <div
            ref={dropdownRef}
            style={{
                position: 'absolute',
                top: 24,
                left: 24,
                zIndex: 9999,
            }}
        >
            <button
                onClick={toggleDropdown}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#1D4ED8',
                }}
            >
                <img
                    src={currentLanguage.flag}
                    alt="flag"
                    style={{
                        width: 20,
                        height: 20,
                        marginRight: 6,
                        borderRadius: 4,
                    }}
                />
                <span>{currentLanguage.name}</span>
                <span style={{ marginLeft: 4 }}>▾</span>
            </button>

            {open && (
                <div
                    style={{
                        marginLeft: 8,
                        position: 'absolute',
                        left: '100%',
                        top: 0,
                        padding: '8px 0',
                        backgroundColor: '#ffffff',
                        borderRadius: 12,
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
                        width: 160,
                    }}
                >
                    {languages.map((l) => (
                        <div
                            key={l.lang}
                            onClick={() => changeLanguage(l.lang)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '10px 16px',
                                cursor: 'pointer',
                                backgroundColor: l.lang === currentLang ? '#f3f4f6' : 'transparent',
                                fontSize: '14px',
                                fontWeight: 400,
                            }}
                        >
                            <img
                                src={l.flag}
                                alt={l.name}
                                style={{
                                    width: 20,
                                    height: 20,
                                    marginRight: 10,
                                    borderRadius: 4,
                                }}
                            />
                            <span>{l.name}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export { Languages };