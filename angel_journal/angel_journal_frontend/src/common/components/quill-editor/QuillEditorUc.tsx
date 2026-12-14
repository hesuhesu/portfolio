import { Controller, Control } from 'react-hook-form';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // ✅ 반드시 필요!

interface QuillEditorProps {
  className?: string;
  control: Control<any>;
  name: string;
  placeholder?: string;
  height?: string;
}

const QuillEditorUc = ({
  className = '',
  control,
  name,
  placeholder,
  height = '100px',
}: QuillEditorProps) => {
  const modules = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ indent: '-1' }, { indent: '+1' }],
      [{ align: [] }],
      ['clean'],
    ],
  };

  const formats = [
    'bold',
    'italic',
    'underline',
    'strike',
    'list',
    'bullet',
    'indent',
    'align',
  ];

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <ReactQuill
          value={field.value || ''}
          onChange={field.onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          style={{ height: `${height}` }}
          theme='snow'
          className={className}
        />
      )}
    />
  );
};

export default QuillEditorUc;
