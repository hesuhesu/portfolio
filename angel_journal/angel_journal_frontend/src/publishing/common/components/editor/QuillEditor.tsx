import React, { useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface QuillEditorProps {
  value?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  height?: string;
  toolbarDisabled?: boolean;
  className?: string;
}

const QuillEditor: React.FC<QuillEditorProps> = ({
  value = '',
  onChange,
  placeholder = '',
  height = '100%',
  toolbarDisabled = false,
  className = '',
}) => {
  const [content, setContent] = useState(value);

  useEffect(() => {
    setContent(value);
  }, [value]); // ✅ value가 바뀔 때마다 content 갱신

  const handleChange = (content: string) => {
    setContent(content);
    onChange?.(content);
  };

  const baseModules = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ indent: '-1' }, { indent: '+1' }],
      [{ align: [] }],
      ['clean'],
    ],
  };

  // toolbarDisabled가 true일 때는 툴바 모듈 비활성화
  const modules = toolbarDisabled ? { toolbar: false } : baseModules;

  const formats = [
    'header',
    'bold',
    'italic',
    'underline',
    'strike',
    'list',
    'bullet',
    'indent',
    'link',
    'image',
    'align',
  ];

  return (
    <div>
      <ReactQuill
        value={content}
        onChange={handleChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        style={{ height: `${height}` }}
        className={className}
      />
    </div>
  );
};

export default QuillEditor;
