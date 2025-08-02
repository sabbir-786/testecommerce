import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "sonner";

const BASE_URL = "/api/user";

// 1. Get current user
export const fetchCurrentUser = createAsyncThunk("shopUser/fetch", async (_, thunkAPI) => {
    try {
        const res = await axios.get(`${BASE_URL}/me`, { withCredentials: true });
        return res.data.user;
    } catch (err) {
        return thunkAPI.rejectWithValue("Failed to fetch user");
    }
});

// 2. Update profile (name, phone, address, email)
export const updateShopUserProfile = createAsyncThunk("shopUser/updateProfile", async (data, thunkAPI) => {
    try {
        const res = await axios.put(`${BASE_URL}/profile`, data, { withCredentials: true });
        toast.success("Profile updated");
        return res.data.user;
    } catch (err) {
        toast.error("Failed to update profile");
        return thunkAPI.rejectWithValue("Profile update failed");
    }
});

// 3. Update profile picture
export const updateShopUserProfilePic = createAsyncThunk("shopUser/updateProfilePic", async (file, thunkAPI) => {
    try {
        const formData = new FormData();
        formData.append("image", file);

        const res = await axios.put(`${BASE_URL}/profile-pic`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
            withCredentials: true,
        });

        toast.success("Profile picture updated");
        return res.data.user;
    } catch (err) {
        toast.error("Failed to update profile picture");
        return thunkAPI.rejectWithValue("Profile picture update failed");
    }
});

// 4. Change password
export const changeShopUserPassword = createAsyncThunk("shopUser/changePassword", async (passwords, thunkAPI) => {
    try {
        const res = await axios.put(`${BASE_URL}/change-password`, passwords, {
            withCredentials: true,
        });
        toast.success("Password changed successfully");
        return res.data.message;
    } catch (err) {
        const msg = err.response?.data?.message || "Password change failed";
        toast.error(msg);
        return thunkAPI.rejectWithValue(msg);
    }
});

const shopUserSlice = createSlice({
    name: "shopUser",
    initialState: {
        user: null,
        isLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCurrentUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(fetchCurrentUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            .addCase(updateShopUserProfile.fulfilled, (state, action) => {
                state.user = action.payload;
            })

            .addCase(updateShopUserProfilePic.fulfilled, (state, action) => {
                state.user = action.payload;
            })

            .addCase(changeShopUserPassword.rejected, (state, action) => {
                state.error = action.payload;
            });
    },
});

export default shopUserSlice.reducer;
