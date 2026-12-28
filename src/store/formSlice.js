import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  EMPTY_FIELDS,
  clearFormDraft,
  loadFormDraft,
  saveFormDraft,
  submitFormToServer,
} from '../services/api';

// Асинхронная отправка формы через Redux Thunk
export const submitContactForm = createAsyncThunk(
  'form/submit',
  async ({ fields, source }, { rejectWithValue }) => {
    try {
      await submitFormToServer(fields);
      return source;
    } catch (err) {
      return rejectWithValue(
        err?.message || 'Ошибка при отправке. Попробуйте отправить форму еще раз.'
      );
    }
  }
);

// Состояние формы: поля (из localStorage), статус запроса и ошибка
const formSlice = createSlice({
  name: 'form',
  initialState: {
    fields: loadFormDraft(),
    status: 'idle',
    error: null,
    activeSource: 'footer',
  },
  reducers: {
    updateField(state, { payload: { name, value } }) {
      state.fields[name] = value;
      saveFormDraft(state.fields);

      if (state.status === 'succeeded' || state.status === 'failed') {
        state.status = 'idle';
        state.error = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactForm.pending, (state, action) => {
        state.status = 'loading';
        state.error = null;
        state.activeSource = action.meta.arg?.source || 'footer';
      })
      .addCase(submitContactForm.fulfilled, (state) => {
        state.status = 'succeeded';
        state.error = null;
        state.fields = { ...EMPTY_FIELDS };
        clearFormDraft();
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          action.payload || 'Ошибка при отправке. Попробуйте отправить форму еще раз.';
      });
  },
});

export const { updateField } = formSlice.actions;
export default formSlice.reducer;
