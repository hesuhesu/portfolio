import { useMemo } from 'react';
import {
  ACCESSORY_TAB_ITEMS,
  AccessoryTabKey,
} from '../../constants/accessoryTabs';
import { FileInfo, InsuranceAccessoryDetailRes } from '../../model';
import { ItemButtonA } from '../../features/file/ItemButtonA';
import { ItemButtonB } from '../../features/file/ItemButtonB';

interface AccessoryDocumentListProps {
  insuranceDetail?: InsuranceAccessoryDetailRes;
  tabkey: AccessoryTabKey;
  checkedFileKeys: string[];
  setTabkey: (tabKey: AccessoryTabKey) => void;
  setCheckedFileKeys: React.Dispatch<React.SetStateAction<string[]>>;
}

// 보험 액세서리 문서 목록 영역을 단일 컴포넌트로 관리한다.
export const AccessoryDocumentList = ({
  insuranceDetail,
  tabkey,
  checkedFileKeys,
  setTabkey,
  setCheckedFileKeys,
}: AccessoryDocumentListProps) => {
  const checkedKeySet = useMemo(
    () => new Set(checkedFileKeys),
    [checkedFileKeys],
  );

  const toggleChecked = (fileKey: string, checked: boolean) => {
    setCheckedFileKeys((prev) =>
      checked ? [...prev, fileKey] : prev.filter((key) => key !== fileKey),
    );
  };

  return (
    <>
      {ACCESSORY_TAB_ITEMS.map((item) => {
        const rawData = insuranceDetail?.[item.key] as
          | FileInfo[]
          | { fileKey?: string }
          | undefined;
        const fileKeys = Array.isArray(rawData)
          ? rawData.map((file) => file.fileKey).filter(Boolean)
          : rawData?.fileKey
            ? [rawData.fileKey]
            : [];
        const data =
          item.kind === 'B'
            ? rawData
            : Array.isArray(rawData)
              ? rawData
              : rawData?.fileKey
                ? [rawData as FileInfo]
                : [];
        const checked =
          fileKeys.length > 0 &&
          fileKeys.every((fileKey) => checkedKeySet.has(fileKey));

        if (item.kind === 'B') {
          return (
            <ItemButtonB
              key={item.key}
              enable={tabkey === item.key}
              title={item.title}
              handleTab={() => setTabkey(item.key)}
              data={data}
              checked={checked}
              onChangeChecked={(nextChecked: boolean) => {
                if (fileKeys.length === 0) return;
                fileKeys.forEach((fileKey) =>
                  toggleChecked(fileKey, nextChecked),
                );
              }}
            />
          );
        }

        return (
          <ItemButtonA
            key={item.key}
            enable={tabkey === item.key}
            title={item.title}
            handleTab={() => setTabkey(item.key)}
            data={Array.isArray(data) ? data : []}
            checked={checked}
            onChangeChecked={(nextChecked: boolean) => {
              if (fileKeys.length === 0) return;
              fileKeys.forEach((fileKey) =>
                toggleChecked(fileKey, nextChecked),
              );
            }}
          />
        );
      })}
    </>
  );
};
