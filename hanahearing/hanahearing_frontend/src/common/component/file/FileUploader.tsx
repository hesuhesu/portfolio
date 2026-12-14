type Props = {
  onChange: (e: any) => any;
  id: string;
  ref?: any;
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function FileUploader(props: Props) {
  return <input {...props} type={'file'} className={'d-none'} />;
}
