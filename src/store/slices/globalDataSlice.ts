import type { GlobalDataStateType } from '@models/redux/global.data';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { routes } from '@router/routes';

const initialState = {} as GlobalDataStateType;

const globalDataSlice = createSlice({
    name: 'global_data',
    initialState,
    reducers: {
        setIsOpenMobileMenu(state: GlobalDataStateType, action: PayloadAction<boolean>) {
            state.isOpenMobileMenu = action.payload;
        },
        setCurrentOpenSubmenu(state: GlobalDataStateType, action: PayloadAction<keyof typeof routes|undefined>) {
            state.currentOpenSubmenu = action.payload;
        }
    }
});

export const {
    setIsOpenMobileMenu,
    setCurrentOpenSubmenu
} = globalDataSlice.actions;

export default globalDataSlice.reducer;