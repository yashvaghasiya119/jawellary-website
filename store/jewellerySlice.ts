
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { JewelleryItem } from '../types';
import { INITIAL_JEWELLERY_DATA } from '../constants';

interface JewelleryState {
  items: JewelleryItem[];
}

const initialState: JewelleryState = {
  items: INITIAL_JEWELLERY_DATA,
};

const jewellerySlice = createSlice({
  name: 'jewellery',
  initialState,
  reducers: {
    addJewellery: (state, action: PayloadAction<JewelleryItem>) => {
      state.items.unshift(action.payload);
    },
  },
});

export const { addJewellery } = jewellerySlice.actions;
export default jewellerySlice.reducer;
