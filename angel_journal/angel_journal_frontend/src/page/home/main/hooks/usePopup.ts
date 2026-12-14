import { useState } from 'react';

type PopupName =
  | 'healthRecord'
  | 'picture'
  | 'select1'
  | 'select2'
  | 'select3'
  | 'select3Detail'
  | 'select4';

interface Position {
  x: number;
  y: number;
}

interface PopupState {
  show: boolean;
  position: Position | null;
  data?: Partial<any>;
}

export const usePopup = () => {
  const [popups, setPopups] = useState<Record<PopupName, PopupState>>({
    healthRecord: { show: false, position: null },
    picture: { show: false, position: null },
    select1: { show: false, position: null },
    select2: { show: false, position: null },
    select3: { show: false, position: null },
    select3Detail: { show: false, position: null },
    select4: { show: false, position: null },
  });

  const openPopup = (
    name: PopupName,
    position: Position,
    data?: Partial<any>,
  ) => {
    setPopups((prev) => {
      // healthRecord는 항상 독립
      if (name === 'healthRecord') {
        return {
          ...prev,
          healthRecord: { show: true, position, data },
        };
      }

      // 다른 팝업을 열 때도 healthRecord 상태는 유지
      const next = { ...prev };

      (Object.keys(next) as PopupName[]).forEach((key) => {
        if (key === 'healthRecord') return;

        next[key] = {
          show: key === name,
          position: key === name ? position : null,
          data: key === name ? data : undefined,
        };
      });

      return next;
    });
  };

  const closePopup = (name: PopupName) => {
    setPopups((prev) => ({
      ...prev,
      [name]: { show: false, position: null },
    }));
  };

  return { popups, openPopup, closePopup };
};
