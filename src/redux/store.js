import { configureStore } from "@reduxjs/toolkit";
import themeSlice from "./reducers/themeSlice";
import cartSlice from "./reducers/cartSlice";

const store = configureStore({
    reducer: {
        // add all your reducers slice here 
        theme: themeSlice,
        cart: cartSlice,
    }
});


export default store;