import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {LOCATIONS} from '../../data/locations';

interface AppState {
  selectedLocationId: string;
}

const initialState: AppState = {
  selectedLocationId: LOCATIONS[0].id,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLocation: (state, action: PayloadAction<string>) => {
      state.selectedLocationId = action.payload;
    },
  },
});

export const {setLocation} = appSlice.actions;
export default appSlice.reducer;
