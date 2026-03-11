import React from 'react';
import clsx from 'clsx';

export function Input({ label, id, className, ...props }) {
    return (
        <div className={clsx('form-group', className)}>
            {label && <label htmlFor={id} className="form-label">{label}</label>}
            <input id={id} className="form-input" {...props} />
        </div>
    );
}
