import { configureStore } from '@reduxjs/toolkit';
import { wsApi } from "@/services/wsApi";


export const store = configureStore({
  reducer: {
    [wsApi.reducerPath]: wsApi.reducer,
  },
  middleware: (getDefault) =>
    getDefault().concat(wsApi.middleware),
});
