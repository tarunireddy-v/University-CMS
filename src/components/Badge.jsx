import React from 'react';
import clsx from 'clsx';

export function Badge({ status, className }) {
    // normalize status to class map
    const s = status.toLowerCase();
    let badgeClass = 'badge-pending';

    if (s === 'in progress') badgeClass = 'badge-progress';
    if (s === 'resolved') badgeClass = 'badge-resolved';

    return (
        <span className={clsx('badge', badgeClass, className)}>
            {status}
        </span>
    );
}
