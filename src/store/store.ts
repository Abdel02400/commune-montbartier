import { configureStore } from '@reduxjs/toolkit';
import globalDataSlice from '@store/slices/globalDataSlice';

export const store = configureStore({
    reducer: {
        global_data: globalDataSlice,
    }
});