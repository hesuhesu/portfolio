import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  getActiveCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import PrivatePageChrome from '@/common/navigation/PrivatePageChrome';
import { toAppPath } from '@/common/utils/routePath';
import {
  MYCARE_DOCUMENT_CATEGORY_TABS,
  type MyCareDocumentCategory,
  type MyCareDocumentItem,
} from './model/mycareDocumentTypes';
import { MYCARE_DOCUMENT_PATHS } from './mycareDocumentPaths';
import { useGetMyCareDocuments } from './hooks/useGetMyCareDocuments';
import {
  formatMyCareDocumentSummaryCount,
  mapMyCareDocumentResponses,
} from './utils/mapMyCareDocuments';
import {
  countMyCareDocumentsByCategory,
  filterMyCareDocuments,
  filterMyCareDocumentsBySaleId,
} from './utils/mycareDocumentUtils';
import { isMyCarePdfDownloadOnlyInApp } from './utils/mycareDocumentAppDownload';
import { useDownloadMyCareDocument } from './utils/useDownloadMyCareDocument';
import './mycare-document-list.scss';

/** URL ?saleId= — 내 보청기 카드에서 진입 시 해당 판매 서류만 */
function parseSaleIdParam(value: string | null): number | null {
  if (!value?.trim()) {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

/** 문서함 — 목록·필터·미리보기 진입 */
function MyCareDocument() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const saleIdFilter = parseSaleIdParam(searchParams.get('saleId'));
  const [activeCode, setActiveCode] = useState(() => getActiveCode());
  const [activeCategory, setActiveCategory] =
    useState<MyCareDocumentCategory>('all');
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    return subscribeDeviceStore(() => setActiveCode(getActiveCode()));
  }, []);

  const { data, isFetched, isLoading } = useGetMyCareDocuments(activeCode);
  const isReady = !!activeCode && isFetched;

  const documents = useMemo(() => {
    const mapped = mapMyCareDocumentResponses(data?.documents, isReady);
    return filterMyCareDocumentsBySaleId(mapped, saleIdFilter);
  }, [data?.documents, isReady, saleIdFilter]);

  const filteredDocuments = useMemo(
    () => filterMyCareDocuments(documents, activeCategory, keyword),
    [documents, activeCategory, keyword],
  );

  const { downloadDocument, isDownloading } = useDownloadMyCareDocument();

  const summaryCounts = useMemo(() => {
    if (!isReady) {
      return { all: 0, contract: 0, subsidy: 0 };
    }
    // saleId 필터 시 목록 기준으로 요약 재계산
    if (saleIdFilter != null) {
      return countMyCareDocumentsByCategory(documents);
    }
    if (data?.summary) {
      return data.summary;
    }
    return countMyCareDocumentsByCategory(documents);
  }, [data?.summary, documents, isReady, saleIdFilter]);

  const handleOpenDocument = async (document: MyCareDocumentItem) => {
    if (isMyCarePdfDownloadOnlyInApp(document.fileOrgName)) {
      if (isDownloading) {
        return;
      }
      await downloadDocument(document);
      return;
    }

    navigate(toAppPath(MYCARE_DOCUMENT_PATHS.modal), {
      state: { document },
    });
  };

  return (
    <>
      <PrivatePageChrome
        showBack
        backTo={toAppPath('home')}
        breadcrumb={[
          { label: '홈', to: toAppPath('home') },
          { label: '내 케어' },
          { label: '문서함' },
        ]}
      />

      <p className="fw-600 lh-140 mb-12px d-block">문서함</p>
      <div className="search_wrap">
        <div className="search_icon" aria-hidden="true" />
        <input
          type="search"
          className="my_input search"
          placeholder="서류 검색"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
      </div>

      <section
        className="tab_menu_wrap scroll_menu mtb-16px"
        role="tablist"
        aria-label="문서 유형 필터"
      >
        {MYCARE_DOCUMENT_CATEGORY_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tabmenu_btn${activeCategory === tab.id ? ' active' : ''}`}
            role="tab"
            aria-selected={activeCategory === tab.id}
            aria-controls="document-list"
            onClick={() => setActiveCategory(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </section>

      <section className="shadow_wrap grey grid_3_wrap ptb-12px plr-0px mb-12px">
        <div className="flex_col_center border_lr g-4px">
          <b className="f-20px lh-140 t-teal">
            {formatMyCareDocumentSummaryCount(summaryCounts.all, isReady)}
          </b>
          <span className="f-14px lh-140 t-grey">전체 문서</span>
        </div>
        <div className="flex_col_center border_lr g-4px">
          <b className="f-20px lh-140 t-blue">
            {formatMyCareDocumentSummaryCount(summaryCounts.contract, isReady)}
          </b>
          <span className="f-14px lh-140 t-grey">계약서</span>
        </div>
        <div className="flex_col_center border_lr g-4px">
          <b className="f-20px lh-140 t-orange3">
            {formatMyCareDocumentSummaryCount(summaryCounts.subsidy, isReady)}
          </b>
          <span className="f-14px lh-140 t-grey">급여 서류</span>
        </div>
      </section>

      <div className="flex_col g-10px" id="document-list" role="tabpanel">
        {isLoading && !isFetched ? (
          <p className="f-14px lh-140 t-grey t-center pd-16px">불러오는 중…</p>
        ) : filteredDocuments.length === 0 ? (
          <p className="f-14px lh-140 t-grey t-center pd-16px">
            표시할 서류가 없습니다.
          </p>
        ) : (
          filteredDocuments.map((document) => (
            <article
              key={document.id}
              className="mycare-document-list__row line_wrap br_d9 ptb-12px plr-16px"
            >
              <div className="mycare-document-list__main">
                <img
                  className="mycare-document-list__icon"
                  alt=""
                  src={`${import.meta.env.BASE_URL}assets/icons/${document.icon}`}
                  aria-hidden="true"
                />
                <div className="mycare-document-list__text flex_col g-6px">
                  <b className="f-18px lh-140 mycare-document-list__title">
                    {document.title}
                  </b>
                  <p className="f-14px lh-140 t-grey">{document.date}</p>
                  {document.fileOrgName ? (
                    <p className="f-14px lh-140 t-grey mycare-document-list__filename">
                      {document.fileOrgName}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="flex_end">
                <button
                  type="button"
                  className="mini_btn navy mycare-document-list__action"
                  disabled={
                    isMyCarePdfDownloadOnlyInApp(document.fileOrgName) &&
                    isDownloading
                  }
                  onClick={() => {
                    void handleOpenDocument(document);
                  }}
                >
                  {isMyCarePdfDownloadOnlyInApp(document.fileOrgName)
                    ? '다운로드'
                    : '보기'}
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </>
  );
}

export default MyCareDocument;
