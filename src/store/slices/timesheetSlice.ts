import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchTimesheets, submitTimesheet as submitEntry } from '../../api/timesheet.api';

export interface TimesheetEntry {
  id: number;
  date: string;
  projectName: string;
  taskDescription: string;
  hoursWorked: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  submittedAt?: string;
}

interface TimesheetState {
  entries: TimesheetEntry[];
  loading: boolean;
  error: string | null;
  weeklyHours: number;
}

const initialState: TimesheetState = {
  entries: [],
  loading: false,
  error: null,
  weeklyHours: 0,
};

export const getTimesheets = createAsyncThunk(
  'timesheet/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchTimesheets();
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load timesheets');
    }
  }
);

export const addTimesheetEntry = createAsyncThunk(
  'timesheet/submit',
  async (entry: Omit<TimesheetEntry, 'id' | 'status' | 'submittedAt'>, { rejectWithValue }) => {
    try {
      return await submitEntry(entry);
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Failed to submit timesheet');
    }
  }
);

const timesheetSlice = createSlice({
  name: 'timesheet',
  initialState,
  reducers: {
    updateStatus(state, action: PayloadAction<{ id: number; status: TimesheetEntry['status'] }>) {
      const entry = state.entries.find((e) => e.id === action.payload.id);
      if (entry) entry.status = action.payload.status;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTimesheets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTimesheets.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
        state.weeklyHours = action.payload.reduce((sum: number, e: TimesheetEntry) => sum + e.hoursWorked, 0);
      })
      .addCase(getTimesheets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addTimesheetEntry.fulfilled, (state, action) => {
        state.entries.unshift(action.payload);
        state.weeklyHours += action.payload.hoursWorked;
      });
  },
});

export const { updateStatus } = timesheetSlice.actions;
export default timesheetSlice.reducer;
