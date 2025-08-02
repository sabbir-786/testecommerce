// redux/features/banner/bannerSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchBanners = createAsyncThunk("banner/fetchBanners", async () => {
    const res = await axios.get("http://localhost:5000/api/admin/banners");
    return res.data;
});

export const uploadBanner = createAsyncThunk("banner/uploadBanner", async (formData) => {
    const res = await axios.post("http://localhost:5000/api/admin/banners", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return res.data;
});

export const deleteBanner = createAsyncThunk("banner/deleteBanner", async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/banners/${id}`);
    return id;
});

const bannerSlice = createSlice({
    name: "banner",
    initialState: {
        banners: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBanners.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchBanners.fulfilled, (state, action) => {
                state.loading = false;
                state.banners = action.payload;
            })
            .addCase(fetchBanners.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(uploadBanner.fulfilled, (state, action) => {
                state.banners.push(action.payload);
            })
            .addCase(deleteBanner.fulfilled, (state, action) => {
                state.banners = state.banners.filter((b) => b._id !== action.payload);
            });
    },
});

export default bannerSlice.reducer;