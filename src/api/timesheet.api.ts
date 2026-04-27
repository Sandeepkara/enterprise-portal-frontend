import axiosInstance from './axiosInstance';
import type { TimesheetEntry } from '../store/slices/timesheetSlice';

export const fetchTimesheets = async (): Promise<TimesheetEntry[]> => {
  const response = await axiosInstance.get<TimesheetEntry[]>('/timesheets');
  return response.data;
};

export const submitTimesheet = async (
  entry: Omit<TimesheetEntry, 'id' | 'status' | 'submittedAt'>
): Promise<TimesheetEntry> => {
  const response = await axiosInstance.post<TimesheetEntry>('/timesheets', entry);
  return response.data;
};

export const approveTimesheet = async (id: number): Promise<TimesheetEntry> => {
  const response = await axiosInstance.put<TimesheetEntry>(`/timesheets/${id}/approve`);
  return response.data;
};

export const rejectTimesheet = async (id: number, reason: string): Promise<TimesheetEntry> => {
  const response = await axiosInstance.put<TimesheetEntry>(`/timesheets/${id}/reject`, { comments: reason });
  return response.data;
};
