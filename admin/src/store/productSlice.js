import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "sonner";

// Get all products
export const getAllProducts = createAsyncThunk("adminProducts/getAll", async (_, thunkAPI) => {
    try {
        const res = await axios.get("http://localhost:5000/api/admin/products");
        return res.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to fetch products");
    }
});

// Add new product
export const addNewProduct = createAsyncThunk("adminProducts/add", async (formData, thunkAPI) => {
    try {
        const res = await axios.post("http://localhost:5000/api/admin/products", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product added");
        return res.data;
    } catch (err) {
        toast.error("Add failed");
        return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to add product");
    }
});

// Edit product
export const editProduct = createAsyncThunk("adminProducts/edit", async ({ id, formData }, thunkAPI) => {
    try {
        const res = await axios.put(`http://localhost:5000/api/admin/products/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product updated");
        return res.data;
    } catch (err) {
        toast.error("Update failed");
        return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to update product");
    }
});

// Delete product
export const deleteProduct = createAsyncThunk("adminProducts/delete", async (id, thunkAPI) => {
    try {
        await axios.delete(`http://localhost:5000/api/admin/products/${id}`);
        toast.success("Product deleted");
        return id;
    } catch (err) {
        toast.error("Delete failed");
        return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to delete product");
    }
});

const adminProductSlice = createSlice({
    name: "adminProducts",
    initialState: {
        products: [],
        loading: false,
        error: null,
        selectedProduct: null,
    },
    reducers: {
        setSelectedProduct: (state, action) => {
            state.selectedProduct = action.payload;
        },
        clearSelectedProduct: (state) => {
            state.selectedProduct = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(getAllProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(addNewProduct.fulfilled, (state, action) => {
                state.products.unshift(action.payload);
            })
            .addCase(editProduct.fulfilled, (state, action) => {
                const index = state.products.findIndex(p => p._id === action.payload._id);
                if (index !== -1) {
                    state.products[index] = action.payload;
                }
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.products = state.products.filter(p => p._id !== action.payload);
            });
    },
});

export const { setSelectedProduct, clearSelectedProduct } = adminProductSlice.actions;
export default adminProductSlice.reducer;
