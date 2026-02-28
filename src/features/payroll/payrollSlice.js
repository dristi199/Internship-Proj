import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    basicSalary: 50000,
    allowances: {
        hra: 12500,      // House Rent Allowance (25% of basic)
        travel: 3000,    // Travel Allowance
        medical: 2000,   // Medical Allowance
        special: 5000,   // Special Allowance (10% of basic)
    },
    deductions: {
        pf: 6000,        // Provident Fund (12% of basic)
        tax: 5000,       // Income Tax
        insurance: 1500, // Health Insurance
    },
    netSalary: 0,      // Calculated automatically
    payslips: [
        { month: 'January 2024', amount: 60000, status: 'paid', date: '2024-01-31' },
        { month: 'February 2024', amount: 60000, status: 'paid', date: '2024-02-29' },
        { month: 'March 2024', amount: 60000, status: 'paid', date: '2024-03-31' },
        { month: 'April 2024', amount: 60000, status: 'paid', date: '2024-04-30' },
        { month: 'May 2024', amount: 60000, status: 'paid', date: '2024-05-31' },
        { month: 'June 2024', amount: 60000, status: 'paid', date: '2024-06-30' },
    ],
    loading: false,
    error: null,
};

// Calculate net salary
const computeNetSalary = (state) => {
    const totalAllowances = Object.values(state.allowances).reduce((a, b) => a + b, 0);
    const totalDeductions = Object.values(state.deductions).reduce((a, b) => a + b, 0);
    return state.basicSalary + totalAllowances - totalDeductions;
};

// Pre-calculate netSalary
initialState.netSalary = computeNetSalary(initialState);

const payrollSlice = createSlice({
    name: 'payroll',
    initialState,
    reducers: {
        updateSalary: (state, action) => {
            state.basicSalary = action.payload;
            state.netSalary = computeNetSalary(state);
        },
        updateAllowances: (state, action) => {
            state.allowances = { ...state.allowances, ...action.payload };
            state.netSalary = computeNetSalary(state);
        },
        updateDeductions: (state, action) => {
            state.deductions = { ...state.deductions, ...action.payload };
            state.netSalary = computeNetSalary(state);
        },
    },
});

export const { updateSalary, updateAllowances, updateDeductions } = payrollSlice.actions;
export default payrollSlice.reducer;
