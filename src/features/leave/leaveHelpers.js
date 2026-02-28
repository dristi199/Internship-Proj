// Helper: Calculate number of working days between two dates (excluding weekends)
export const calculateWorkingDays = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end < start) return 0;

    let count = 0;
    const current = new Date(start);
    while (current <= end) {
        const day = current.getDay();
        if (day !== 0 && day !== 6) count++;
        current.setDate(current.getDate() + 1);
    }
    return count;
};

// Helper: Get leave type label
export const getLeaveTypeLabel = (type) => {
    const labels = {
        sick: 'Sick Leave',
        casual: 'Casual Leave',
        annual: 'Annual Leave',
    };
    return labels[type] || type;
};

// Helper: Get status color class
export const getStatusColor = (status) => {
    const colors = {
        pending: 'yellow',
        approved: 'green',
        rejected: 'red',
        cancelled: 'gray',
    };
    return colors[status] || 'gray';
};

// Helper: Check if date is past
export const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(date) < today;
};
