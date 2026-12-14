import React from 'react';

export default function EditorView({
  content,
  minHeight = 50,
  maxHeight = 500,
  className = '',
  compact = false,
}: {
  content: string;
  minHeight?: number;
  maxHeight?: number;
  className?: string;
  /** CARP 등 EditorUc compact(13px)와 동일한 읽기 전용 표시 */
  compact?: boolean;
}) {
  const contentClassName = [
    'editor-view-content',
    compact ? 'editor-view-content--compact' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <style>
        {`
          .editor-view-content {
            padding: 15px;
            font-family: NotoSansKR-Regular, sans-serif;
            font-size: 16px;
            line-height: 1.6;
            color: #333;
          }

          .editor-view-content--compact {
            padding: 8px 10px;
            font-size: 13px;
            line-height: 1.5;
          }

          .editor-view-content p {
            margin: 10px 0;
          }

          .editor-view-content--compact p {
            margin: 4px 0;
          }

          .editor-view-content strong {
            font-weight: 600;
          }

          .editor-view-content ul,
          .editor-view-content ol {
            margin: 10px 0;
            padding-left: 30px;
          }

          .editor-view-content ul li,
          .editor-view-content ol li {
            margin: 5px 0;
          }

          .editor-view-content h1,
          .editor-view-content h2,
          .editor-view-content h3,
          .editor-view-content h4,
          .editor-view-content h5,
          .editor-view-content h6 {
            margin: 15px 0 10px;
            font-weight: 600;
            line-height: 1.3;
          }

          .editor-view-content h1 { font-size: 24px; }
          .editor-view-content h2 { font-size: 20px; }
          .editor-view-content h3 { font-size: 18px; }
          .editor-view-content h4 { font-size: 16px; }
          .editor-view-content h5 { font-size: 14px; }
          .editor-view-content h6 { font-size: 13px; }

          .editor-view-content--compact h1 { font-size: 18px; }
          .editor-view-content--compact h2 { font-size: 16px; }
          .editor-view-content--compact h3 { font-size: 15px; }
          .editor-view-content--compact h4 { font-size: 14px; }
          .editor-view-content--compact h5 { font-size: 13px; }
          .editor-view-content--compact h6 { font-size: 12px; }

          .editor-view-content--compact ul,
          .editor-view-content--compact ol {
            margin: 6px 0;
            padding-left: 22px;
          }

          .editor-view-content--compact ul li,
          .editor-view-content--compact ol li {
            margin: 2px 0;
          }

          .editor-view-content a {
            color: #0066cc;
            text-decoration: underline;
          }

          .editor-view-content a:hover {
            color: #004080;
          }

          .editor-view-content hr {
            border: 0;
            border-top: 1px solid #ddd;
            margin: 15px 0;
          }

          .editor-view-content table {
            border-collapse: collapse;
            width: 100%;
            margin: 10px 0;
            border: 1px solid #ddd;
          }

          .editor-view-content table th,
          .editor-view-content table td {
            border: 1px solid #ddd;
            padding: 8px 12px;
            text-align: left;
          }

          .editor-view-content table th {
            background-color: #f5f5f5;
            font-weight: 600;
          }

          .editor-view-content img {
            max-width: 100%;
            height: auto;
            margin: 10px 0;
          }

          .editor-view-content blockquote {
            margin: 10px 0;
            padding: 10px 15px;
            border-left: 4px solid #ddd;
            background-color: #f9f9f9;
          }
        `}
      </style>
      <div
        className={contentClassName}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </>
  );
}
