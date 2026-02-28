import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginUser } from './authAPI';

// Load from localStorage
const loadAuthState = () => {
    try {
        const serialized = localStorage.getItem('ems_auth');
        return serialized ? JSON.parse(serialized) : null;
    } catch {
        return null;
    }
};

const savedAuth = loadAuthState();

const initialState = {
    user: savedAuth?.user || null,
    token: savedAuth?.token || null,
    isAuthenticated: !!savedAuth?.token,
    loading: false,
    error: null,
};

// Async thunk for login
export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
    try {
        const data = await loginUser(credentials);
        return data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
            localStorage.removeItem('ems_auth');
        },
        clearError: (state) => {
            state.error = null;
        },
        updateUserProfile: (state, action) => {
            state.user = { ...state.user, ...action.payload };
            // Persist updated user to localStorage
            const authData = { user: state.user, token: state.token };
            localStorage.setItem('ems_auth', JSON.stringify(authData));
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
                state.error = null;
                // Persist to localStorage
                localStorage.setItem('ems_auth', JSON.stringify(action.payload));
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { logout, clearError, updateUserProfile } = authSlice.actions;
export default authSlice.reducer;
