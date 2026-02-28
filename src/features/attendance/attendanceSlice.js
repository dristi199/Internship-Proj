import { createSlice } from '@reduxjs/toolkit';

// Generate attendance sample records for past 30 days
const generateSampleRecords = () => {
    const records = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dayOfWeek = date.getDay();
        // Skip weekends
        if (dayOfWeek === 0 || dayOfWeek === 6) continue;

        const dateStr = date.toISOString().split('T')[0];
        // Simulate some absences
        const isPresent = Math.random() > 0.15;
        records.push({
            id: dateStr,
            date: dateStr,
            status: isPresent ? 'present' : 'absent',
            checkIn: isPresent ? '09:00 AM' : null,
            checkOut: isPresent ? '06:00 PM' : null,
        });
    }
    return records;
};

const sampleRecords = generateSampleRecords();
const totalWorkingDays = sampleRecords.length;
const totalPresentDays = sampleRecords.filter((r) => r.status === 'present').length;

const initialState = {
    records: sampleRecords,
    totalPresentDays,
    totalWorkingDays,
    todayMarked: false,
};

const attendanceSlice = createSlice({
    name: 'attendance',
    initialState,
    reducers: {
        // Mark today as present
        markAttendance: (state) => {
            const today = new Date().toISOString().split('T')[0];
            const existing = state.records.find((r) => r.date === today);

            if (!existing) {
                const now = new Date();
                const timeStr = now.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                });

                state.records.unshift({
                    id: today,
                    date: today,
                    status: 'present',
                    checkIn: timeStr,
                    checkOut: null,
                });
                state.totalPresentDays += 1;
                state.totalWorkingDays += 1;
            }
            state.todayMarked = true;
        },

        // Mark check-out time
        markCheckOut: (state) => {
            const today = new Date().toISOString().split('T')[0];
            const record = state.records.find((r) => r.date === today);
            if (record) {
                const now = new Date();
                record.checkOut = now.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                });
            }
        },
    },
});

export const { markAttendance, markCheckOut } = attendanceSlice.actions;
export default attendanceSlice.reducer;
