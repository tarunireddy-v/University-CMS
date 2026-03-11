import React from 'react';
import clsx from 'clsx';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  ...props 
}) {
  return (
    <button 
      className={clsx(
        'btn', 
        `btn-${variant}`, 
        size === 'sm' && 'btn-sm',
        className
      )} 
      {...props}
    >
      {children}
    </button>
  );
}
