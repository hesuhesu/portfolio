import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import dayjs from 'dayjs';
import * as pdfjsLib from 'pdfjs-dist';

export type AgreeChoice = 'agree' | 'disagree';

/** 고객 서명 이미지 파일 서버 URL */
export function buildCustomerSignFileUrl(fileKey: string): string {
  return `${process.env.REACT_APP_FILE_SERVER_URL}/customer/${fileKey}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Y/N → agree/disagree (미저장·null 시 fallback) */
export function ynToAgreeChoice(
  value: string | null | undefined,
  fallback: AgreeChoice,
): AgreeChoice {
  if (value == null || value === '') {
    return fallback;
  }
  const v = value.trim().toUpperCase();
  if (v === 'Y' || v === 'AGREE' || v === '1') {
    return 'agree';
  }
  if (v === 'N' || v === 'DISAGREE' || v === '0') {
    return 'disagree';
  }
  return fallback;
}

export function agreeChoiceToYn(choice: AgreeChoice): 'Y' | 'N' {
  return choice === 'agree' ? 'Y' : 'N';
}

/** 서명 PNG를 data URL로 변환 (html2canvas CORS 회피) */
export async function fetchImageAsDataUrl(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('서명 이미지를 불러오지 못했습니다.');
  }
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('서명 이미지 변환에 실패했습니다.'));
      }
    };
    reader.onerror = () =>
      reject(new Error('서명 이미지 변환에 실패했습니다.'));
    reader.readAsDataURL(blob);
  });
}

export interface PrivacyConsentPdfParams {
  customerName: string;
  phoneNumber: string;
  agreedAt: string;
  signatureDataUrl?: string | null;
  requireAgree: AgreeChoice;
  optional1Agree: AgreeChoice;
  optional2Agree: AgreeChoice;
}

function agreeCheckHtml(
  _prefix: string,
  requiredLabel: '(필수)' | '(선택)',
  value: AgreeChoice,
): string {
  const agreeChecked = value === 'agree' ? ' checked' : '';
  const disagreeChecked = value === 'disagree' ? ' checked' : '';
  return [
    '<div class="agree_question_wrap">',
    '<h3>위와 같이 귀하의 개인정보를 수집 및 활용하는 것에 동의하십니까?</h3>',
    '<div class="privacy_check_wrap">',
    `<span>${requiredLabel}</span>`,
    '<div class="form-check my_privacy_form_check">',
    `<input class="form-check-input" type="checkbox"${agreeChecked} disabled />`,
    `<label class="form-check-label">동의함</label>`,
    '</div>',
    '<div class="form-check my_privacy_form_check">',
    `<input class="form-check-input" type="checkbox"${disagreeChecked} disabled />`,
    `<label class="form-check-label">동의하지 않음</label>`,
    '</div>',
    '</div></div>',
  ].join('');
}

function agreeCheckHtmlThirdParty(value: AgreeChoice): string {
  const agreeChecked = value === 'agree' ? ' checked' : '';
  const disagreeChecked = value === 'disagree' ? ' checked' : '';
  return [
    '<div class="agree_question_wrap">',
    '<h3>위와 같이 귀하의 개인정보를 제3자에게 제공하는 것에 동의하십니까?</h3>',
    '<div class="privacy_check_wrap">',
    '<span>(선택)</span>',
    '<div class="form-check my_privacy_form_check">',
    `<input class="form-check-input" type="checkbox"${agreeChecked} disabled />`,
    '<label class="form-check-label">동의함</label>',
    '</div>',
    '<div class="form-check my_privacy_form_check">',
    `<input class="form-check-input" type="checkbox"${disagreeChecked} disabled />`,
    '<label class="form-check-label">동의하지 않음</label>',
    '</div>',
    '</div></div>',
  ].join('');
}

/**
 * 1p: 1번 / 2p: 2·3번 / 3p: 4번 이후+서명
 * 페이지별 독립 루트 — html2pdf page-break의 상단 공백을 피한다.
 */
export function buildPrivacyConsentPageHtmls({
  customerName,
  phoneNumber,
  agreedAt,
  signatureDataUrl,
  requireAgree,
  optional1Agree,
  optional2Agree,
}: PrivacyConsentPdfParams): string[] {
  const agreed = dayjs(agreedAt);
  const name = escapeHtml(customerName || '');
  const phone = escapeHtml(phoneNumber || '');
  const signatureBlock = signatureDataUrl
    ? `<img class="privacy_consent_pdf_sign_img" src="${signatureDataUrl}" alt="서명" />`
    : '<p class="single signature" style="color:#c4c4c4;">(인)</p>';

  const wrapPage = (inner: string) =>
    [
      '<div class="privacy_consent_pdf_root">',
      '<div class="privacy_agree_content privacy_consent_pdf_page">',
      inner,
      '</div></div>',
    ].join('');

  const page1 = wrapPage(
    [
      '<div class="privacy_card_wrap">',
      '<h3>1. 개인정보 수집 및 활용에 대한 동의 (필수) </h3>',
      '<p>센터는 보청기 상담 및 구매, 사후 관리 등 서비스 제공을 위하여 다음과 같이 고객님의 개인정보를 수집 및 활용합니다.<br />아래의 개인정보는 서비스 제공에 필수적이므로 동의를 거부하실 경우 서비스 이용이 제한될 수 있습니다.</p>',
      '<h3>[개인정보 수집 및 활용 내역]</h3>',
      '<div class="table_scroll my_privacy_table">',
      '<table class="table table-bordered my_table">',
      '<thead><tr><th>구분</th><th>수집/활용 목적</th><th>수집 항목</th><th>보유 및 이용 기간</th></tr></thead>',
      '<tbody>',
      '<tr>',
      '<td rowspan="4" class="text-center" style="vertical-align:middle;">필수</td>',
      '<td><h5>1. 보청기 상담 및 구매 계약 이행</h5><p>- 고객 상담 기록 및 예약 관리<br />- 제품 구매 계약 체결 및 진행<br />- 결제 및 청구, 증빙 자료 발행<br />- 제품 배송 및 설치<br />- 청능재활의 정확성 및 서비스 품질 향상을 위한 상담 내용 기록(음성 녹음 포함)</p></td>',
      '<td>성명, 생년월일, 성별, 연락처(휴대폰, 유선), 주소, 결제 정보(카드사명, 카드번호 일부, 계좌번호), 구매 제품 정보, 구매 일자, 상담 기록, 음성 녹음 데이터(청능재활의 정확성 및 서비스 품질 향상을 위해 내부적으로 활용됨, 보관 기간 종료 후 안전하게 파기됩니다.)</td>',
      '<td>서비스 제공 및 구매 계약 종료 후 관련 법령(상법, 국세기본법 등)에 따라 5년간 보관 또는 법정 보관 기간</td>',
      '</tr>',
      '<tr>',
      '<td><h5>2. 보청기 적합 및 사후 관리</h5><p>- 보청기 착용 관련 전문 상담<br />- 청력 검사 및 보청기 적합<br />- 제품 수리 및 유지 보수<br />- 정기적인 관리 서비스 제공</p></td>',
      '<td>청력 검사 데이터, 피팅 데이터, 보청기 설정 정보, 서비스 이력, A/S 내역, 상담 기록</td>',
      '<td>서비스 제공 및 구매 계약 종료 후 관련 법령(상법, 국세기본법 등)에 따라 5년간 보관 또는 법정 보관 기간</td>',
      '</tr>',
      '<tr>',
      '<td><h5>3. 고객 불편 처리 및 분쟁 해결</h5><p>- 고객 불만 사항 접수 및 처리<br />- 분쟁 조정 및 해결</p></td>',
      '<td>성명, 연락처, 상담 기록, 불만/분쟁 내용</td>',
      '<td>불만 및 분쟁 처리 완료 시점으로부터 3년간 보관 또는 법정 보관 기간</td>',
      '</tr>',
      '<tr>',
      '<td><h5>4. 본사(주식회사 오디스랩)와 정보 공유 및 시스템 활용</h5><p>- 원활한 제품 공급 및 서비스 연계<br />- 통합 시스템(ANOS 프로그램) 운영 및 관리<br />- 가맹 센터 전반의 서비스 품질 관리 및 개선 지원</p></td>',
      '<td>성명, 연락처, 구매 제품 정보, 구매 일자, 서비스 이력, 청력/피팅 데이터 등 센터 관리 시스템에 입력된 모든 정보</td>',
      '<td>서비스 제공 및 구매 계약 종료 후 관련 법령(상법, 국세기본법 등)에 따라 5년간 보관 또는 법정 보관 기간</td>',
      '</tr>',
      '</tbody></table></div>',
      agreeCheckHtml('require', '(필수)', requireAgree),
      '</div>',
    ].join(''),
  );

  const page2 = wrapPage(
    [
      '<div class="privacy_card_wrap">',
      '<h3>2. 개인정보 수집 및 활용에 대한 동의 (선택)</h3>',
      '<p>센터는 고객님께 더욱 유익하고 편리한 서비스를 제공하기 위하여 다음과 같이 고객님의 개인정보를 수집 및 활용할 수 있습니다.<br />아래의 개인정보는 선택 사항이므로 동의하지 않으셔도 서비스 이용에는 제한이 없습니다.</p>',
      '<h3>[개인정보 수집 및 활용 내역]</h3>',
      '<div class="table_scroll my_privacy_table">',
      '<table class="table table-bordered my_table">',
      '<thead><tr><th>구분</th><th>수집/활용 목적</th><th>수집 항목</th><th>보유 및 이용 기간</th></tr></thead>',
      '<tbody>',
      '<tr>',
      '<td rowspan="2" class="text-center" style="vertical-align:middle;">선택</td>',
      '<td><h5>1. 마케팅 및 프로모션 활용</h5><p>- 신제품 및 서비스 정보 안내<br />- 이벤트 및 할인 혜택 정보 제공<br />- 고객 맞춤형 마케팅 제안</p></td>',
      '<td>성명, 연락처(휴대폰), 구매 이력, 서비스 이용 형태</td>',
      '<td>동의 철회 시 또는 수집일로부터 3년간<br />(단, 고객 요청 시 즉시 파기)</td>',
      '</tr>',
      '<tr>',
      '<td><h5>2. 통계 및 연구 목적 활용</h5><p>- 서비스 개선을 위한 통계 분석<br />- 사용자 행동 연구 및 신규 서비스 개발</p></td>',
      '<td>청력 검사 데이터, 피팅 데이터, 구매 이력, 서비스 이력, 음성 녹음 데이터 (단, 개인을 식별할 수 없는 <b>비식별화 또는 통계 처리</b>된 형태로만 내부 활용됩니다.)</td>',
      '<td>동의 철회 시 또는 수집일로부터 5년간<br />(단, 고객 요청 시 즉시 파기)</td>',
      '</tr>',
      '</tbody></table></div>',
      agreeCheckHtml('optional1', '(선택)', optional1Agree),
      '</div>',
      '<div class="divider_modal my_privacy_divider"></div>',
      '<div class="privacy_card_wrap">',
      '<h3>3. 개인정보 제3자 제공 동의 (선택)</h3>',
      '<p>센터는 고객님의 개인정보를 다음과 같이 제3자에게 제공할 수 있습니다.<br />아래의 개인정보는 선택 사항이므로 동의하지 않으셔도 서비스 이용에는 제한이 없습니다.</p>',
      '<h3>[개인정보 제3자 제공 내역]</h3>',
      '<div class="table_scroll my_privacy_table">',
      '<table class="table table-bordered my_table">',
      '<thead><tr><th>구분</th><th>제공 목적</th><th>제공 항목</th><th>보유 및 이용 기간</th></tr></thead>',
      '<tbody>',
      '<tr>',
      '<td rowspan="2" class="text-center" style="vertical-align:middle;">선택</td>',
      '<td>- 제품 주문 및 공급<br />- 시스템 운영 및 관리<br />- 통합 서비스 품질 관리 및 개선<br />- 통계 및 연구 (비식별화/통계 처리)</td>',
      '<td>성명, 연락처, 구매 제품 정보, 구매 일자, 서비스 이력, 청력/피팅 데이터 등 센터 관리 시스템에 입력된 모든 정보</td>',
      '<td>서비스 제공 및 구매 계약 종료 후 관련 법령에 따라 5년간 보관 또는 법정 보관 기간</td>',
      '</tr>',
      '<tr>',
      '<td><b>- 고객 이전 및 연계 서비스 제공</b><br />(고객 요청 시에 한하며, 비식별화 또는 통계 처리된 정보 제공)</td>',
      '<td><b>성명, 연락처, 구매 제품 정보, 서비스 이력</b><br />(단, 고객 요청 시에 한하며, 개인을 식별할 수 없는 <b>비식별화 또는 통계 처리</b>된 형태로만 제공됩니다.)</td>',
      '<td>고객 요청 및 정보 제공 시까지<br />(단, 고객 요청 시 즉시 파기)</td>',
      '</tr>',
      '</tbody></table></div>',
      agreeCheckHtmlThirdParty(optional2Agree),
      '</div>',
    ].join(''),
  );

  const page3 = wrapPage(
    [
      '<div class="privacy_card_wrap">',
      '<h3>4. 개인정보 처리 위탁 안내</h3>',
      '<p>센터는 서비스 제공을 위하여 다음과 같이 개인정보 처리 업무를 외부 전문기관에 위탁하고 있습니다.</p>',
      '<div class="table_scroll my_privacy_table">',
      '<table class="table table-bordered my_table">',
      '<thead><tr><th>수탁업체</th><th>위탁 업무 내용</th></tr></thead>',
      '<tbody>',
      '<tr><td class="text-center">주식회사 오디스랩<br />(본사)</td><td>ANOS 프로그램 개발 및 유지보수, 시스템 운영, 데이터 관리 및 보관</td></tr>',
      '<tr><td class="text-center">[택배사명]</td><td>제품 배송</td></tr>',
      '<tr><td class="text-center">[결제 PG사명]</td><td>결제 처리</td></tr>',
      '<tr><td class="text-center">[CRM 솔루션 제공업체명]</td><td>고객 관리 솔루션 제공</td></tr>',
      '</tbody></table></div>',
      '</div>',
      '<div class="divider_modal my_privacy_divider"></div>',
      '<div class="privacy_card_wrap">',
      '<h3>5. 개인정보 동의 거부권 및 불이익</h3>',
      '<p>고객님은 상기 개인정보 수집 및 활용, 제3자 제공에 대한 동의를 거부할 권리가 있습니다.<br />다만, 필수 항목에 대한 동의를 거부하실 경우 서비스 제공에 필수적인 업무를 수행할 수 없어 관련 서비스 이용이 불가능하거나 제한될 수 있습니다.<br />선택 항목에 대한 동의를 거부하시더라도 서비스 이용에는 불이익이 없습니다.</p>',
      '</div>',
      '<div class="divider_modal my_privacy_divider"></div>',
      '<div class="privacy_card_wrap">',
      '<h3>6. 개인정보 열람, 정정, 동의 철회, 삭제 요청</h3>',
      '<p>고객님은 언제든지 자신의 개인정보를 열람, 정정하거나 수집 및 활용 동의를 철회, 삭제를 요청할 수 있습니다.<br />이에 대한 자세한 절차는 [센터 연락처/문의 채널]을 통해 문의하여 주십시오.</p>',
      '</div>',
      '<div class="divider_modal my_privacy_divider"></div>',
      '<div class="privacy_card_wrap">',
      '<h3>본인은 위 내용을 충분히 이해하고 개인정보 수집 및 활용에 동의합니다.</h3>',
      '<div class="privacy_agree_sign">',
      '<div class="sign_wrap"><span>동의 일자</span>',
      `<p>${agreed.format('YYYY')}년 ${agreed.format('MM')}월 ${agreed.format('DD')}일</p>`,
      '</div>',
      '<div class="sign_wrap"><span>성 명</span>',
      '<div class="sign_name_contents">',
      name,
      `<div class="sign_name_right">${signatureBlock}</div>`,
      '</div></div>',
      '<div class="sign_wrap"><span>연 락 처</span>',
      `<p class="text-right">${phone}</p>`,
      '</div>',
      '</div></div>',
    ].join(''),
  );

  return [page1, page2, page3];
}

export function buildPrivacyConsentHtml(
  params: PrivacyConsentPdfParams,
): string {
  return buildPrivacyConsentPageHtmls(params).join('');
}

async function waitForImages(root: HTMLElement): Promise<void> {
  const images = Array.from(root.querySelectorAll('img'));
  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) {
            resolve();
            return;
          }
          img.onload = () => resolve();
          img.onerror = () => resolve();
        }),
    ),
  );
}

/** 페이지별 독립 캡처 후 jsPDF로 합침 — page-break 상단 공백 없음 */
export async function createPrivacyConsentPdfBlob(
  params: PrivacyConsentPdfParams,
): Promise<Blob> {
  const pageHtmls = buildPrivacyConsentPageHtmls(params);
  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '0';
  host.style.top = '0';
  host.style.opacity = '0';
  host.style.pointerEvents = 'none';
  host.style.zIndex = '-1';
  host.style.background = '#fff';
  document.body.appendChild(host);

  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const marginMm = 8;
  const pageWidthMm = pdf.internal.pageSize.getWidth();
  const pageHeightMm = pdf.internal.pageSize.getHeight();
  const maxWidthMm = pageWidthMm - marginMm * 2;
  const maxHeightMm = pageHeightMm - marginMm * 2;

  try {
    for (let i = 0; i < pageHtmls.length; i += 1) {
      host.innerHTML = pageHtmls[i];
      const root = host.querySelector(
        '.privacy_consent_pdf_root',
      ) as HTMLElement;
      await waitForImages(root);

      const canvas = await html2canvas(root, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        scrollX: 0,
        scrollY: 0,
        width: Math.ceil(root.scrollWidth),
        windowWidth: Math.ceil(root.scrollWidth),
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      let renderWidth = maxWidthMm;
      let renderHeight = (canvas.height * renderWidth) / canvas.width;
      if (renderHeight > maxHeightMm) {
        renderHeight = maxHeightMm;
        renderWidth = (canvas.width * renderHeight) / canvas.height;
      }

      if (i > 0) {
        pdf.addPage();
      }
      pdf.addImage(
        imgData,
        'JPEG',
        marginMm,
        marginMm,
        renderWidth,
        renderHeight,
      );
    }

    return pdf.output('blob');
  } finally {
    document.body.removeChild(host);
  }
}

let isPdfWorkerReady = false;

function ensurePdfWorker(): void {
  if (isPdfWorkerReady) {
    return;
  }
  if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.mjs',
      import.meta.url,
    ).toString();
  }
  isPdfWorkerReady = true;
}

/** PDF Blob → 페이지별 PNG base64 (구매계약서 preview 형태) */
export async function renderPdfBlobToPngBase64Pages(
  pdfBlob: Blob,
): Promise<string[]> {
  ensurePdfWorker();
  const pdfBuffer = await pdfBlob.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(pdfBuffer),
    verbosity: 0,
    isEvalSupported: false,
  });
  const pdf = await loadingTask.promise;

  try {
    const pages: string[] = [];
    for (let pageNo = 1; pageNo <= pdf.numPages; pageNo += 1) {
      const pdfPage = await pdf.getPage(pageNo);
      const viewport = pdfPage.getViewport({ scale: 1.8 });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const context = canvas.getContext('2d');
      if (!context) {
        throw new Error('미리보기 이미지를 그릴 수 없습니다.');
      }
      await pdfPage.render({
        canvasContext: context,
        viewport,
      }).promise;
      const dataUrl = canvas.toDataURL('image/png');
      pages.push(dataUrl.replace(/^data:image\/png;base64,/, ''));
    }
    return pages;
  } finally {
    pdf.destroy();
  }
}
