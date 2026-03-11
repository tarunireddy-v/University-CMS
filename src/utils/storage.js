export const STORAGE_KEY = 'cms_complaints';

export function getComplaints() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

export function saveComplaints(complaints) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
}

// Generate starting data if empty
export function initializeComplaints() {
    if (!localStorage.getItem(STORAGE_KEY)) {
        saveComplaints([
            { id: 'CMP001', category: 'Maintenance', description: 'Leaking pipe in library restroom', date: '2023-10-12', coordinator: 'Coordinator A', status: 'Pending', note: '' },
            { id: 'CMP002', category: 'Academic', description: 'Grade not updated for CS101', date: '2023-10-10', coordinator: 'Coordinator B', status: 'In Progress', note: 'Contacting professor' },
            { id: 'CMP003', category: 'Administrative', description: 'ID card printing issue', date: '2023-10-05', coordinator: 'Coordinator A', status: 'Resolved', note: 'New ID issued' },
        ]);
    }
}
