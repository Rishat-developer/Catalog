import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getProducts = createAsyncThunk(() => {
    return async () => {
        const response = await fetch('https://dummyjson.com/products');
        const result = await response.json()

        console.log(result);

    }
})

const initialState = {
    product: {},
    status: "init",
    total: null,
    skip: null,
    limit: null

}
const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getProducts.fulfilled, (state, action) => {
            console.log(action.payload);
            state.products = action.payload.products;

        })
    }
})

const productReducer = productSlice.reducer();

export default productReducer;