import {
  experienceProductFingerprint,
  productListFingerprint,
  saleProductFingerprint,
} from '../logic/saleProductFingerprint';

describe('productListFingerprint', () => {
  test('inventory/product/side가 같으면 가격만 달라도 동일 지문이다', () => {
    const before = {
      itemDataList: [
        { inventoryId: 1, productId: 10, side: 'L', payAmount: '1000' },
      ],
    };
    const after = {
      itemDataList: [
        { inventoryId: 1, productId: 10, side: 'L', payAmount: '9999' },
      ],
    };
    expect(productListFingerprint(before)).toBe(productListFingerprint(after));
  });

  test('productId가 바뀌면 지문이 달라진다', () => {
    const before = {
      itemDataList: [{ inventoryId: 1, productId: 10, side: 'L' }],
    };
    const after = {
      itemDataList: [{ inventoryId: 1, productId: 11, side: 'L' }],
    };
    expect(productListFingerprint(before)).not.toBe(
      productListFingerprint(after),
    );
  });

  test('판매·체험 별칭이 같은 지문을 만든다', () => {
    const source = {
      itemDataList: [{ inventoryId: 2, productId: 20, hideSide: 'R' }],
    };
    expect(saleProductFingerprint(source)).toBe(
      experienceProductFingerprint(source),
    );
  });
});
