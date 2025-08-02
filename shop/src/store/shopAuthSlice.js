import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isAuthenticated: false,
    isLoading: true,
    user: null,
    error: null,
    forgotMessage: null,
    resetMessage: null,
};

export const shopLogin = createAsyncThunk("shop/login", async (formData) => {
    const response = await axios.post(
        "http://localhost:5000/api/shop/auth/login",
        formData,
        { withCredentials: true }
    );
    return response.data;
});

export const shopRegister = createAsyncThunk("shop/register", async (formData) => {
    const response = await axios.post(
        "http://localhost:5000/api/shop/auth/register",
        formData,
        { withCredentials: true }
    );
    return response.data;
});

export const shopLogout = createAsyncThunk("shop/logout", async () => {
    const response = await axios.post(
        "http://localhost:5000/api/shop/auth/logout",
        {},
        { withCredentials: true }
    );
    return response.data;
});

export const shopCheckAuth = createAsyncThunk("shop/checkauth", async () => {
    const response = await axios.get(
        "http://localhost:5000/api/shop/auth/check-auth",
        {
            withCredentials: true,
            headers: {
                "Cache-Control": "no-store, no-cache, must-revalidate",
            },
        }
    );
    return response.data;
});

export const forgotPassword = createAsyncThunk(
    "auth/forgotPassword",
    async (email, thunkAPI) => {
        try {
            const response = await axios.post(
                "http://localhost:4000/auth/forgot-password",
                { email }
            );
            return response.data.message;
        } catch (error) {
            console.error("Forgot password error:", error); // ⬅️ Add this
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Failed to send reset link"
            );
        }
    }
);


export const resetPassword = createAsyncThunk(
    "shop/resetPassword",
    async ({ token, newPassword }, thunkAPI) => {
        try {
            const response = await axios.post(
                `http://localhost:4000/auth/reset-password/${token}`,
                { newPassword },
                { withCredentials: true }
            );
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "Reset failed");
        }
    }
);

const shopAuthSlice = createSlice({
    name: "shopAuth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(shopLogin.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(shopLogin.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.success ? action.payload.user : null;
                state.isAuthenticated = action.payload.success;
            })
            .addCase(shopLogin.rejected, (state) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            })

            .addCase(shopRegister.fulfilled, (state) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            })

            .addCase(shopCheckAuth.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.success ? action.payload.user : null;
                state.isAuthenticated = action.payload.success;
            })

            .addCase(shopCheckAuth.rejected, (state) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            })

            .addCase(shopLogout.fulfilled, (state) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
            })

            .addCase(forgotPassword.pending, (state) => {
                state.isLoading = true;
                state.forgotMessage = null;
                state.error = null;
            })
            .addCase(forgotPassword.fulfilled, (state, action) => {
                state.isLoading = false;
                state.forgotMessage = action.payload;
                state.error = null;
            })
            .addCase(forgotPassword.rejected, (state, action) => {
                state.isLoading = false;
                state.forgotMessage = null;
                state.error = action.payload; // ✅ Capture the error message
            })

            // 🔑 RESET PASSWORD
            .addCase(resetPassword.pending, (state) => {
                state.isLoading = true;
                state.resetMessage = null;
            })
            .addCase(resetPassword.fulfilled, (state, action) => {
                state.isLoading = false;
                state.resetMessage = action.payload?.message || null;
            })

            .addCase(resetPassword.rejected, (state, action) => {
                state.isLoading = false;
                state.resetMessage = null;
                state.error = action.payload;
            });

    },
});

export default shopAuthSlice.reducer;