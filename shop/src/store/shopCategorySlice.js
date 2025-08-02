// src/store/features/category/shopCategorySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch categories for the shop side
export const fetchShopCategories = createAsyncThunk(
    "shopCategory/fetchShopCategories",
    async () => {
        const res = await axios.get("http://localhost:5000/api/admin/categories");
        return res.data;
    }
);

const shopCategorySlice = createSlice({
    name: "shopCategory",
    initialState: {
        categories: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchShopCategories.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchShopCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.categories = action.payload;
            })
            .addCase(fetchShopCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default shopCategorySlice.reducer;
