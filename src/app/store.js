import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import employeeReducer from '../features/employees/employeeSlice';
import leaveReducer from '../features/leave/leaveSlice';
import attendanceReducer from '../features/attendance/attendanceSlice';
import payrollReducer from '../features/payroll/payrollSlice';

const store = configureStore({
    reducer: {
        auth: authReducer,
        employee: employeeReducer,
        leave: leaveReducer,
        attendance: attendanceReducer,
        payroll: payrollReducer,
    },
});

export default store;
