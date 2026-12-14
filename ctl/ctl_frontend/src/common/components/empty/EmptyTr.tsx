interface PropsType {
  colSpan?: number;
  msg?: string;
}

export default function EmptyTr({ colSpan, msg }: PropsType) {
  return (
    <tr>
      <td className='text-center' colSpan={colSpan ?? 50}>
        {msg ?? '데이터 자료가 없습니다.'}
      </td>
    </tr>
  );
}
