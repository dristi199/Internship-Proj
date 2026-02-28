import { createSlice } from '@reduxjs/toolkit';
import { calculateWorkingDays } from './leaveHelpers';

// Sample initial leave history
const sampleLeaves = [
    {
        id: 1,
        type: 'sick',
        startDate: '2024-01-10',
        endDate: '2024-01-12',
        days: 3,
        reason: 'Fever and cold',
        status: 'approved',
        appliedOn: '2024-01-09',
    },
    {
        id: 2,
        type: 'casual',
        startDate: '2024-02-14',
        endDate: '2024-02-14',
        days: 1,
        reason: 'Personal work',
        status: 'approved',
        appliedOn: '2024-02-12',
    },
    {
        id: 3,
        type: 'annual',
        startDate: '2024-03-20',
        endDate: '2024-03-25',
        days: 4,
        reason: 'Family vacation',
        status: 'approved',
        appliedOn: '2024-03-10',
    },
];

const initialState = {
    leaves: sampleLeaves,
    leaveBalance: {
        sick: 12,    // 15 - 3 used
        casual: 11,  // 12 - 1 used
        annual: 16,  // 20 - 4 used
    },
    loading: false,
    error: null,
};

const leaveSlice = createSlice({
    name: 'leave',
    initialState,
    reducers: {
        // Apply for leave
        applyLeave: (state, action) => {
            const { type, startDate, endDate, reason } = action.payload;
            const days = calculateWorkingDays(startDate, endDate);

            const newLeave = {
                id: Date.now(),
                type,
                startDate,
                endDate,
                days,
                reason,
                status: 'pending',
                appliedOn: new Date().toISOString().split('T')[0],
            };

            state.leaves.unshift(newLeave);
            // Deduct balance when applied
            state.leaveBalance[type] -= days;
        },

        // Cancel a pending leave
        cancelLeave: (state, action) => {
            const leaveId = action.payload;
            const leave = state.leaves.find((l) => l.id === leaveId);
            if (leave && leave.status === 'pending') {
                // Restore balance
                state.leaveBalance[leave.type] += leave.days;
                leave.status = 'cancelled';
            }
        },

        // Update leave status (admin-like, but available for demo)
        updateLeaveStatus: (state, action) => {
            const { id, status } = action.payload;
            const leave = state.leaves.find((l) => l.id === id);
            if (leave) {
                if (status === 'rejected' && leave.status === 'pending') {
                    // Restore balance if rejected
                    state.leaveBalance[leave.type] += leave.days;
                }
                leave.status = status;
            }
        },

        // Deduct leave balance manually
        deductLeaveBalance: (state, action) => {
            const { type, days } = action.payload;
            if (state.leaveBalance[type] >= days) {
                state.leaveBalance[type] -= days;
            }
        },
    },
});

export const { applyLeave, cancelLeave, updateLeaveStatus, deductLeaveBalance } =
    leaveSlice.actions;

export default leaveSlice.reducer;
