// redux/features/banner/shopBannerSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Only fetch banners for frontend
export const fetchShopBanners = createAsyncThunk("shopBanner/fetchShopBanners", async () => {
    const res = await axios.get("http://localhost:5000/api/admin/banners");
    return res.data;
});

const shopBannerSlice = createSlice({
    name: "shopBanner",
    initialState: {
        banners: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchShopBanners.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchShopBanners.fulfilled, (state, action) => {
                state.loading = false;
                state.banners = action.payload;
            })
            .addCase(fetchShopBanners.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default shopBannerSlice.reducer;
