import { useEffect, useState } from 'react';
import SearchFilterActions from '../../../../common/components/button/SearchFilterActions';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { useGetCompany } from '../../../../hooks/업체관리/useGetCompany';
import {
  defaultGetCompanyApiForm,
  GetCompanyFormContents,
} from '../../../../interfaces/업체관리';
import RegisterBusinessModal from '../mod/RegisterBusinessModal';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';

interface BusinessListProps {
  selectCompany: GetCompanyFormContents | null;
  setSelectCompany: React.Dispatch<
    React.SetStateAction<GetCompanyFormContents | null>
  >;
}

const BusinessList = ({
  selectCompany,
  setSelectCompany,
}: BusinessListProps) => {
  const { canEdit } = useMenuPermission(9);
  const { handleModal } = useModal();

  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [typingKeyword, setTypingKeyword] = useState<string>(searchKeyword);

  const { data: getCompany } = useGetCompany({
    ...defaultGetCompanyApiForm,
    page: '1',
    size: '10000',
    searchKeyword: searchKeyword,
  });

  useEffect(() => {
    if (!getCompany) return;
    if (!selectCompany) {
      setSelectCompany(getCompany.contents?.[0] ?? null);
    }
  }, [getCompany]);

  // 등록
  const handleRegisterBusinessModal = () => {
    handleModal({
      isOpen: true,
      className: 'm_md',
      title: '업체 등록',
      contents: <RegisterBusinessModal depth={1} />,
      type: '',
      depth: 1,
    });
  };

  return (
    <>
      <section className='contents_sec h-stretch'>
        <div className='contents_header'>
          <p className='c_header_title'>업체 목록</p>
          {canEdit && (
            <TotalBtn
              btnText='+ 등록'
              className='color1 plr-12px'
              onClick={handleRegisterBusinessModal}
            />
          )}
        </div>
        <div className='contents_sec_main pd-0px'>
          <div className='flex_row_center g-8px pd-20px'>
            <article className='filter_contents_wrap w-100 pr-12px'>
              <div className='select-label'>
                <span>검색어</span>
              </div>
              <input
                type='text'
                className='my_input'
                placeholder='업체명/코드/담당자'
                value={typingKeyword}
                onChange={(e) => setTypingKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setSearchKeyword(typingKeyword);
                  }
                }}
              />
            </article>
            <SearchFilterActions
              searchType='button'
              onSearch={() => setSearchKeyword(typingKeyword)}
              onReset={() => {
                setTypingKeyword('');
                setSearchKeyword('');
              }}
            />
          </div>
          <ul className='vendors_list scroll maxh-815px'>
            {getCompany?.contents?.map((company: GetCompanyFormContents) => (
              <li
                className={`vendors_item ${selectCompany === company ? 'active' : ''}`}
                onClick={() => setSelectCompany(company)}
              >
                <div className='flex_col g-6px'>
                  <b className='f-700'>{company.name}</b>
                  <p className='f-12px lh-140 t-grey'>
                    {company.manager ?? '담당자 없음'} ·{' '}
                    {company.businessNumber ?? '사업자번호 없음'}
                  </p>
                </div>
                <span className='t-right f-14px lh-140 t-grey'>
                  {company.code ?? '코드 없음'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default BusinessList;
