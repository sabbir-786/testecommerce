import { configureStore } from "@reduxjs/toolkit";
import adminAuthReducer from './authSlice.js'
import adminUserReducer from './userSlice.js'

import adminFeatureSlice from './adminFeatureSlice.js';
import adminProductsSlice from './productSlice.js';
import adminOrderSlice from './adminOrderSlice.js';
import categorySlice from "./categorySlice.js";
import bannerSlice from './bannerSlice.js'

const store = configureStore({
    reducer: {
        adminAuth: adminAuthReducer,
        adminUsers: adminUserReducer,
        adminProducts: adminProductsSlice,
        adminOrder: adminOrderSlice,
        adminFeature: adminFeatureSlice,
        category: categorySlice,
        banner: bannerSlice,
    },
});

export default store;