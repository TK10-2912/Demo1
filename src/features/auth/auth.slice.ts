import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';
import { getSpringBoot3AuthenticationAPI } from '../../api/generated/api';
import type { LoginRequest, SocialLoginRequest } from '../../api/generated/model';

const { authenticateUser, socialLogin } = getSpringBoot3AuthenticationAPI();

// ... (other imports and interfaces)

export const socialLoginUser = createAsyncThunk<
    { token: string; user: User },
    SocialLoginRequest,
    { rejectValue: string }
>(
    'auth/socialLogin',
    async (request, { rejectWithValue }) => {
        try {
            const response = await socialLogin(request);
            const token = response.accessToken;

            if (!token) {
                return rejectWithValue('No access token received');
            }

            const user = decodeToken(token);
            if (!user) {
                return rejectWithValue('Invalid token received');
            }

            return { token, user };
        } catch (error: any) {
            const message = error.response?.data?.message || 'Social login failed';
            return rejectWithValue(message);
        }
    }
);

// ... (loginUser thunk)

export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    exp?: number; // Token expiration
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    token: string | null;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    token: localStorage.getItem('token'),
    loading: false,
    error: null,
};

// Helper: Decode token and map to User
const decodeToken = (token: string): User | null => {
    try {
        const decoded: any = jwtDecode(token);
        // Map claims to User object. Adjust based on actual JWT structure.
        return {
            id: decoded.sub || decoded.id || 'unknown',
            name: decoded.name || decoded.sub || 'User',
            email: decoded.email || decoded.sub || '',
            role: decoded.roles?.[0] || 'student', // Assuming roles array
            exp: decoded.exp
        };
    } catch (error) {
        console.error('Invalid token', error);
        return null;
    }
};

export const loginUser = createAsyncThunk<
    { token: string; user: User },
    LoginRequest,
    { rejectValue: string }
>(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await authenticateUser(credentials);
            const token = response.accessToken;

            if (!token) {
                return rejectWithValue('No access token received');
            }

            const user = decodeToken(token);
            if (!user) {
                return rejectWithValue('Invalid token received');
            }

            return { token, user };
        } catch (error: any) {
            const message = error.response?.data?.message || 'Login failed';
            return rejectWithValue(message);
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            localStorage.setItem('token', action.payload.token);
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
            localStorage.removeItem('token');
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.token = action.payload.token;
                localStorage.setItem('token', action.payload.token);
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Login failed';
            })
            .addCase(socialLoginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(socialLoginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.token = action.payload.token;
                localStorage.setItem('token', action.payload.token);
            })
            .addCase(socialLoginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Social login failed';
            });
    },
});

// Restore user from local storage token on app load if needed
export const initializeAuth = () => (dispatch: any) => {
    const token = localStorage.getItem('token');
    if (token) {
        const user = decodeToken(token);
        if (user) {
            dispatch(authSlice.actions.setUser({ user, token }));
        } else {
            localStorage.removeItem('token');
        }
    }
};

export const { setUser, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
