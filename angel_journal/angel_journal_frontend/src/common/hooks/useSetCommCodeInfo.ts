import { useSetAtom } from 'jotai';
import {
  asInfo,
  browserInfo,
  countryInfo,
  jbInfo,
  regionInfo,
  scInfo,
  stInfo,
  trInfo,
  wkInfo,
  wtInfo,
} from '../state/index';
import { GetCommcodeForm } from '../../interface/commcode';

/**
 * @param AS: 병설구분
 * @param BROWSER: 브라우저
 * @param COUNTRY: 국가
 * @param JB: 직업
 * @param REGION: 지역
 * @param SC: 증상계통
 * @param ST: 재고입력구분
 * @param TR: 처치코드
 * @param WK: 직원구분
 * @param WT: 직장구분
 */

export function useSetCommCodeInfo() {
  const setAsInfo = useSetAtom(asInfo);
  const setBrowserInfo = useSetAtom(browserInfo);
  const setCountryInfo = useSetAtom(countryInfo);
  const setJbInfo = useSetAtom(jbInfo);
  const setRegionInfo = useSetAtom(regionInfo);
  const setScInfo = useSetAtom(scInfo);
  const setStInfo = useSetAtom(stInfo);
  const setTrInfo = useSetAtom(trInfo);
  const setWkInfo = useSetAtom(wkInfo);
  const setWtInfo = useSetAtom(wtInfo);

  const setCommCodeByCategory = (codes: GetCommcodeForm[]) => {
    const as = codes?.filter((c) => c.category === 'AS');
    const browser = codes?.filter((c) => c.category === 'BROWSER');
    const country = codes?.filter((c) => c.category === 'COUNTRY');
    const jb = codes?.filter((c) => c.category === 'JB');
    const region = codes?.filter((c) => c.category === 'REGION');
    const sc = codes?.filter((c) => c.category === 'SC');
    const st = codes?.filter((c) => c.category === 'ST');
    const tr = codes?.filter((c) => c.category === 'TR');
    const wk = codes?.filter((c) => c.category === 'WK');
    const wt = codes?.filter((c) => c.category === 'WT');

    setAsInfo(as);
    setBrowserInfo(browser);
    setCountryInfo(country);
    setJbInfo(jb);
    setRegionInfo(region);
    setScInfo(sc);
    setStInfo(st);
    setTrInfo(tr);
    setWkInfo(wk);
    setWtInfo(wt);

    if (
      as === undefined ||
      browser === undefined ||
      country === undefined ||
      jb === undefined ||
      region === undefined ||
      sc === undefined ||
      st === undefined ||
      tr === undefined ||
      wk === undefined ||
      wt === undefined
    ) {
      return;
    }
    // ✅ 각 카테고리별 콘솔 출력
    // console.group('%c[COMM CODE INFO]', 'color: #007acc; font-weight: bold;');
    // console.log('AS (병설구분):', as);
    // console.log('BROWSER (브라우저):', browser);
    // console.log('COUNTRY (국가):', country);
    // console.log('JB (직업):', jb);
    // console.log('REGION (지역):', region);
    // console.log('SC (증상계통):', sc);
    // console.log('ST (재고입력구분):', st);
    // console.log('TR (처치코드):', tr);
    // console.log('WK (직원구분):', wk);
    // console.log('WT (직장구분):', wt);
    // console.groupEnd();
  };

  return { setCommCodeByCategory };
}
