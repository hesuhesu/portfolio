import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface QuillEditorProps {
  value?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  style?: React.CSSProperties | string;
  className?: string;
  noHeader?: boolean;
}

const QuillEditor: React.FC<QuillEditorProps> = ({
  value = '',
  onChange,
  placeholder = '',
  style,
  className,
  noHeader = false,
}) => {
  const [content, setContent] = useState(value);

  const handleChange = (content: string) => {
    setContent(content);
    onChange?.(content);
  };

  const modules = noHeader
    ? { toolbar: false }
    : {
        toolbar: [
          ['bold', 'italic', 'underline', 'strike'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          [{ indent: '-1' }, { indent: '+1' }],
          [{ align: [] }],
          ['clean'],
        ],
      };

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
    <ReactQuill
      value={content}
      onChange={handleChange}
      modules={modules}
      formats={formats}
      placeholder={placeholder}
      className={className} // ⭐ 외부 className 도 전달 가능
      readOnly={!onChange}
    />
  );
};

export default QuillEditor;
