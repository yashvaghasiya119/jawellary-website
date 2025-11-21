
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserRole } from '../types';

interface UserState {
  role: UserRole;
}

const initialState: UserState = {
  role: UserRole.USER,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserRole: (state, action: PayloadAction<UserRole>) => {
      state.role = action.payload;
    },
  },
});

export const { setUserRole } = userSlice.actions;
export default userSlice.reducer;
