// core (MUI)
import {
    enUS as enUSCore,
    frFR as frFRCore,
    viVN as viVNCore,
    zhCN as zhCNCore,
    arSA as arSACore,
    koKR as koKRCore, // 가정: MUI에서 한국어 로케일을 제공하는 경우
} from '@mui/material/locale';
// date pickers (MUI)
import {
    enUS as enUSDate,
    frFR as frFRDate,
    viVN as viVNDate,
    zhCN as zhCNDate,
    koKR as koKRDate, // 가정: MUI에서 한국어 로케일을 제공하는 경우
} from '@mui/x-date-pickers/locales';
// data grid (MUI)
import {
    enUS as enUSDataGrid,
    frFR as frFRDataGrid,
    viVN as viVNDataGrid,
    zhCN as zhCNDataGrid,
    arSD as arSDDataGrid,
    koKR as koKRDataGrid, // 가정: MUI에서 한국어 로케일을 제공하는 경우
} from '@mui/x-data-grid/locales';
// ----------------------------------------------------------------------

export const allLangs = [
    {
        value: 'ko', // 한국어 추가
        label: 'Korean',
        countryCode: 'KR',
        adapterLocale: 'ko-kr',
        numberFormat: { code: 'ko-KR', currency: 'KRW' },
        systemValue: {
            components: {
                ...koKRCore.components,
                ...koKRDate.components,
                ...koKRDataGrid.components,
            },
        },
    },
    {
        value: 'en',
        label: 'English',
        countryCode: 'US',
        adapterLocale: 'en',
        numberFormat: { code: 'en-US', currency: 'USD' },
        systemValue: {
            components: { ...enUSDate.components, ...enUSDataGrid.components },
        },
    },
    {
        value: 'fr',
        label: 'French',
        countryCode: 'FR',
        adapterLocale: 'fr',
        numberFormat: { code: 'fr-Fr', currency: 'EUR' },
        systemValue: {
            components: {
                ...frFRCore.components,
                ...frFRDate.components,
                ...frFRDataGrid.components,
            },
        },
    },
    {
        value: 'vi',
        label: 'Vietnamese',
        countryCode: 'VN',
        adapterLocale: 'vi',
        numberFormat: { code: 'vi-VN', currency: 'VND' },
        systemValue: {
            components: {
                ...viVNCore.components,
                ...viVNDate.components,
                ...viVNDataGrid.components,
            },
        },
    },
    {
        value: 'cn',
        label: 'Chinese',
        countryCode: 'CN',
        adapterLocale: 'zh-cn',
        numberFormat: { code: 'zh-CN', currency: 'CNY' },
        systemValue: {
            components: {
                ...zhCNCore.components,
                ...zhCNDate.components,
                ...zhCNDataGrid.components,
            },
        },
    },
    {
        value: 'ar',
        label: 'Arabic',
        countryCode: 'SA',
        adapterLocale: 'ar-sa',
        numberFormat: { code: 'ar', currency: 'AED' },
        systemValue: {
            components: { ...arSACore.components, ...arSDDataGrid.components },
        },
    },
];

/**
 * Country code:
 * https://flagcdn.com/en/codes.json
 *
 * Number format code:
 * https://gist.github.com/raushankrjha/d1c7e35cf87e69aa8b4208a8171a8416
 */
