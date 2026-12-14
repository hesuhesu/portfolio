import { PostIncomingApiForm } from '../../interface/management';
import { useEffect, useMemo } from 'react';
import dayjs from 'dayjs';
import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
import { useModal } from '../../../../common/hooks/useModal';
import ProductManagementModalContent from './ProductManagementModalContent';
import type { ProductManagementListElementType } from '../../../product/management/interface/list';

const HQ_FRANCHISE_ID = 9999;

type CatalogProductRow = NonNullable<
  ProductManagementListElementType['productData']
>;

interface Data {
  ordersId: number;
  orderCode: string;
  chargeName: string;
  customerName: string;
  ordersAt: string;
}

type FranchiseRow = { franchiseId: number; centerName: string };

const BasicInfoHQ = ({
  incomingId,
  registerParams,
  setRegisterParams,
  onAppendCatalogProducts,
}: {
  incomingId: Data | null;
  registerParams: PostIncomingApiForm;
  setRegisterParams: React.Dispatch<React.SetStateAction<PostIncomingApiForm>>;
  onAppendCatalogProducts: (products: CatalogProductRow[]) => void;
}) => {
  const { handleModal, resetModal } = useModal();
  const { data: franchiseList = [] } = useGetFranchise();

  /** 상품조회 → 상품관리 목록과 동일 UI 모달 */
  const handleProductManagement = () => {
    const fid = Number(registerParams.franchiseId);
    handleModal({
      isOpen: true,
      type: '',
      modalSize: 'xxl',
      title: '상품조회',
      className: 'my_modal modal-xxl modal-product-lookup',
      contents: (
        <ProductManagementModalContent
          initialFranchiseId={fid}
          onRegisterSelection={(products) => {
            onAppendCatalogProducts(products);
            resetModal(1);
          }}
        />
      ),
    });
  };

  /** 전체·본부(0, 9999, -1) 및 표시명 본부 제외 */
  const filteredFranchiseList = useMemo(() => {
    return (franchiseList as FranchiseRow[]).filter((f) => {
      const id = Number(f.franchiseId);
      const name = String(f.centerName ?? '').trim();
      if (id === 0 || id === -1 || id === HQ_FRANCHISE_ID) return false;
      if (name === '본부') return false;
      return true;
    });
  }, [franchiseList]);

  const franchiseSelectValue = useMemo(() => {
    const fid = registerParams?.franchiseId;
    if (fid == null || fid === 0 || fid === -1 || fid === HQ_FRANCHISE_ID) {
      return '';
    }
    const exists = filteredFranchiseList.some(
      (f) => Number(f.franchiseId) === Number(fid),
    );
    return exists ? String(fid) : '';
  }, [registerParams?.franchiseId, filteredFranchiseList]);

  /** 입고일자: 항상 당일 (저장 API용 동기화) */
  const todayStr = dayjs().format('YYYY-MM-DD');
  useEffect(() => {
    setRegisterParams((prev) =>
      prev.incomingDate === todayStr
        ? prev
        : { ...prev, incomingDate: todayStr },
    );
  }, [todayStr, setRegisterParams]);

  useEffect(() => {
    setRegisterParams((prev) => ({
      ...prev,
      ordersNumber: incomingId?.orderCode || '',
      ordersAt: incomingId?.ordersAt || '',
      ordersId: incomingId?.ordersId || 0,
    }));
  }, [incomingId, setRegisterParams]);

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading">:: 기본정보</h3>
        </div>

        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '37.5%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>입고번호</th>
                <td className="px-5px">
                  <input type="text" className="form-control" disabled />
                </td>
                <th>입고일자</th>
                <td className="px-5px">
                  <input
                    type="date"
                    className="form-control bg-light text-secondary"
                    value={todayStr}
                    disabled
                    readOnly
                    aria-readonly="true"
                  />
                </td>
              </tr>
              <tr>
                <th>가맹점</th>
                <td className="px-5px" colSpan={3}>
                  <div className="d-flex align-items-center flex-nowrap gap-2 w-100">
                    <select
                      className="form-select w-25 flex-shrink-0 min-w-0"
                      value={franchiseSelectValue}
                      onChange={(e) => {
                        const v = e.target.value;
                        setRegisterParams((prev) => ({
                          ...prev,
                          franchiseId: v === '' ? 0 : Number(v),
                        }));
                      }}
                    >
                      <option value="">가맹점 선택</option>
                      {filteredFranchiseList.map((f) => (
                        <option
                          key={f.franchiseId}
                          value={String(f.franchiseId)}
                        >
                          {f.centerName}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn btn-success w-90px btn_md flex-shrink-0"
                      onClick={handleProductManagement}
                    >
                      상품조회
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <th className="border-blue-left">
                  비고
                  <span className="text-with-circle" />
                </th>
                <td className="px-5px" colSpan={3}>
                  <input
                    type="text"
                    className="form-control"
                    value={registerParams.remark}
                    onChange={(e) =>
                      setRegisterParams((prev) => ({
                        ...prev,
                        remark: e.target.value,
                      }))
                    }
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoHQ;
