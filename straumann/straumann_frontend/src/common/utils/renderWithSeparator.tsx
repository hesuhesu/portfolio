import React from 'react';

export const renderWithSeparator = (
  value?: string,
  mobile: boolean = false,
) => {
  if (!value) return null;

  const parts = value
    .split('|')
    .map((part) => part.trim())
    .filter(Boolean);

  return mobile
    ? parts.map((label, idx) => (
        <React.Fragment key={idx}>
          {label}
          {idx < parts.length - 1 && (
            <span className='separator mo-sep'>|</span>
          )}
        </React.Fragment>
      ))
    : parts.map((part, idx) => (
        <span key={idx}>
          {part}
          {idx < parts.length - 1 && <span className='separator'>|</span>}
        </span>
      ));
};
