import { configureStore } from "@reduxjs/toolkit";
import shopAuthReducer from './shopAuthSlice.js'
import shopProductsSlice from './shopProductSlice.js'
import shopCartSlice from './shopCartSlice.js'
import shopAddressSlice from './shopAddressSlice.js'
import shopOrderSlice from './shopOrderSlice.js'
import shopSearchSlice from './shopSearchSlice.js'
import shopReviewSlice from './shopReviewSlice.js'
import shopBannerReducer from "./shopBannerSlice.js";
import shopUserSlice from './shopUserSlice.js'
import shopBrandReducer from "./shopBrandSlice.js";
import shopCategoryReducer from './shopCategorySlice.js'



const store = configureStore({
    reducer: {
        shopAuth: shopAuthReducer,
        shopCart: shopCartSlice,
        shopAddress: shopAddressSlice,
        shopOrder: shopOrderSlice,
        shopSearch: shopSearchSlice,
        shopReview: shopReviewSlice,
        shopUser: shopUserSlice,


        // add from admin
        shopBanner: shopBannerReducer,
        shopBrand: shopBrandReducer,
        shopCategory: shopCategoryReducer,
        shopProducts: shopProductsSlice,


    },
});

export default store;