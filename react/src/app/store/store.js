import { configureStore } from '@reduxjs/toolkit';
import pokeReducer from '../../features/poke/store/pokeSlice';

const store = configureStore({
  reducer: {
    poke: pokeReducer,
  },
});

export default store;
