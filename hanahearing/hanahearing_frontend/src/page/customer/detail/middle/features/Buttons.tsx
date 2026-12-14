import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Button from 'react-bootstrap/Button';
import { useParams, useSearchParams } from 'react-router-dom';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';

interface Props {
  onClickBtn: (i: string) => any;
}

export default function Buttons({ onClickBtn }: Props) {
  const { id: customerId } = useParams();
  const [urlSearchParams] = useSearchParams();
  const btn = urlSearchParams.get('btn') ?? '0';
  const search = urlSearchParams.get('search') ?? '0';

  const { goToNavigation } = useGoToNavigation();
  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  const onClick = (i: string) => {
    if (btn === i) {
      onClickBtn('0');
    } else {
      onClickBtn(i);
    }
  };

  // 검색 버튼 클릭 handler
  const onClickSearch = () => {
    commonDataNavigation(
      `${defaultNavigateUrl}/${customerId}`,
      { ...commonData, search: search === '0' ? '1' : '0' },
      false,
    );
  };

  const btnGoToList = () => goToNavigation('customer/management', {}, true);

  return (
    <div className="flex-start-between">
      <div className="my_btngroup_outer mb-0">
        <ButtonGroup className="my_btngroup">
          <Button variant="light" onClick={btnGoToList}>
            <img
              src={
                process.env.PUBLIC_URL + '/assets/icons/icon_btngrp_arrow.png'
              }
              alt=""
            />
          </Button>
          <Button
            className={btn === '1' ? 'btn1 active' : 'btn1'}
            variant="light"
            onClick={() => onClick('1')}
          >
            예약
          </Button>
          <Button
            className={btn === '2' ? 'btn2 active' : 'btn2'}
            variant="light"
            onClick={() => onClick('2')}
          >
            상담
          </Button>
          <Button
            className={btn === '3' ? 'btn3 active' : 'btn3'}
            variant="light"
            onClick={() => onClick('3')}
          >
            판매
          </Button>
          <Button
            className={btn === '4' ? 'btn4 active' : 'btn4'}
            variant="light"
            onClick={() => onClick('4')}
          >
            수리
          </Button>
          <Button
            className={btn === '5' ? 'btn5 active' : 'btn5'}
            variant="light"
            onClick={() => onClick('5')}
          >
            T
          </Button>
          <Button
            className={btn === '6' ? 'btn8 active' : 'btn8'}
            variant="light"
            onClick={() => onClick('6')}
          >
            <img
              src={
                process.env.PUBLIC_URL +
                (btn === '6'
                  ? '/assets/icons/ico_memo_active.png'
                  : '/assets/icons/ico_memo.png')
              }
              alt=""
              style={{ width: '13px', height: '13px', marginRight: '4px' }}
            />
            메모
          </Button>
          <Button
            className={btn === '7' ? 'btn7 active' : 'btn7'}
            variant="light"
            onClick={() => onClick('7')}
          >
            AI 상담
          </Button>
          <Button
            className={btn === '8' ? 'btn9 active' : 'btn9'}
            variant="light"
            onClick={() => onClick('8')}
          >
            <img
              src={
                process.env.PUBLIC_URL +
                (btn === '8'
                  ? '/assets/icons/ico_hearing_active.svg'
                  : '/assets/icons/ico_hearing.svg')
              }
              alt=""
              style={{ width: '13px', height: '13px', marginRight: '4px' }}
            />
            청취기록
          </Button>
          <Button
            className={search == '1' ? 'btn6 active' : 'btn6'}
            variant="light"
            onClick={onClickSearch}
          >
            검색
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
}
