import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Altar, PlacedElement } from '../../types'

interface AltarState {
  currentAltar: Altar | null;
  savedAltars: Altar[];
  isLoading: boolean;
  error: string | null;
}

const initialState: AltarState = {
  currentAltar: null,
  savedAltars: [],
  isLoading: false,
  error: null,
}

const altarSlice = createSlice({
  name: 'altar',
  initialState,
  reducers: {
    setCurrentAltar: (state, action: PayloadAction<Altar>) => {
      state.currentAltar = action.payload;
    },
    addElement: (state, action: PayloadAction<PlacedElement>) => {
      if (state.currentAltar) {
        state.currentAltar.elements.push(action.payload);
      }
    },
    updateElement: (state, action: PayloadAction<PlacedElement>) => {
      if (state.currentAltar) {
        const index = state.currentAltar.elements.findIndex(
          el => el.id === action.payload.id
        );
        if (index !== -1) {
          state.currentAltar.elements[index] = action.payload;
        }
      }
    },
    removeElement: (state, action: PayloadAction<string>) => {
      if (state.currentAltar) {
        state.currentAltar.elements = state.currentAltar.elements.filter(
          el => el.id !== action.payload
        );
      }
    },
    saveAltar: (state, action: PayloadAction<Altar>) => {
      const existingIndex = state.savedAltars.findIndex(
        altar => altar.id === action.payload.id
      );
      if (existingIndex !== -1) {
        state.savedAltars[existingIndex] = action.payload;
      } else {
        state.savedAltars.push(action.payload);
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setState: (_state, action: PayloadAction<AltarState>) => {
      return action.payload;
    },
  },
})

export const {
  setCurrentAltar,
  addElement,
  updateElement,
  removeElement,
  saveAltar,
  setLoading,
  setError,
  setState,
} = altarSlice.actions

export default altarSlice.reducer