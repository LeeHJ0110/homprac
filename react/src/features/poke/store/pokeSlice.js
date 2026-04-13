import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'poke',
  initialState: {
    voList: [],
    vo: {},
    loading: false,
    error: null,
  },
  reducers: {
    setVoList: (state, action) => {
      state.voList = action.payload;
    },
    setVo: (state, action) => {
      state.vo = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    reset: () => initialState,
  },
});

export const { setError, setLoading, setVo, setVoList, reset } = slice.actions;
export default slice.reducer;
