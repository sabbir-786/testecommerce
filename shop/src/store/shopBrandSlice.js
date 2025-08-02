// src/store/features/brand/shopBrandSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch all brands for the shop side
export const fetchShopBrands = createAsyncThunk("shopBrand/fetchShopBrands", async () => {
    const res = await axios.get("http://localhost:5000/api/admin/brands");
    return res.data;
});

const shopBrandSlice = createSlice({
    name: "shopBrand",
    initialState: {
        brands: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchShopBrands.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchShopBrands.fulfilled, (state, action) => {
                state.loading = false;
                state.brands = action.payload;
            })
            .addCase(fetchShopBrands.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default shopBrandSlice.reducer;
