import { createSlice } from '@reduxjs/toolkit';

// Состояние попапа: открыт ли он, фаза rAF-анимации и координаты нажатой кнопки
const modalSlice = createSlice({
  name: 'modal',
  initialState: {
    isOpen: false,
    phase: 'closed',
    progress: 0,
    originRect: null,
    pushedHistory: false,
  },
  reducers: {
    openModalStart(state, { payload = {} }) {
      state.isOpen = true;
      state.phase = 'opening';
      state.progress = 0;
      state.originRect = payload.originRect || null;
      if (typeof payload.pushedHistory === 'boolean') state.pushedHistory = payload.pushedHistory;
    },
    setModalProgress(state, { payload }) {
      state.progress = Math.max(0, Math.min(1, Number(payload) || 0));
    },
    openModalComplete(state) {
      state.phase = 'open';
      state.progress = 1;
    },
    closeModalStart(state) {
      if (state.phase === 'open' || state.phase === 'opening') state.phase = 'closing';
    },
    closeModalComplete(state) {
      state.isOpen = false;
      state.phase = 'closed';
      state.progress = 0;
      state.originRect = null;
      state.pushedHistory = false;
    },
  },
});

export const {
  openModalStart,
  setModalProgress,
  openModalComplete,
  closeModalStart,
  closeModalComplete,
} = modalSlice.actions;
export default modalSlice.reducer;
