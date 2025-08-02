// src/store/shopProductSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAllFilteredProducts = createAsyncThunk(
    "shopProducts/fetchAllFilteredProducts",
    async (params = {}, { rejectWithValue }) => {
        try {
            const response = await axios.get("http://localhost:5000/api/shop/products/get", { params });
            return response.data.data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || "Fetch failed");
        }
    }
);


export const fetchProductDetails = createAsyncThunk(
    "shopProducts/fetchProductDetails",
    async (id, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/shop/products/get/${id}`
            );
            return response.data.data;
        } catch (error) {
            return rejectWithValue(
                error?.response?.data?.message || "Failed to fetch product details"
            );
        }
    }
);


const shopProductSlice = createSlice({
    name: "shopProducts",
    initialState: {
        filteredProducts: [],
        selectedProduct: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearProductDetails(state) {
            state.selectedProduct = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Filtered products
            .addCase(fetchAllFilteredProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllFilteredProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.filteredProducts = action.payload;
            })
            .addCase(fetchAllFilteredProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Product details
            .addCase(fetchProductDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedProduct = action.payload;
            })
            .addCase(fetchProductDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearProductDetails } = shopProductSlice.actions;
export default shopProductSlice.reducer;
