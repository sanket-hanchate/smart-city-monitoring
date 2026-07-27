import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api';
import toast from 'react-hot-toast';

export const fetchComplaints = createAsyncThunk(
  'complaints/fetchComplaints',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await API.get('/complaints', { params });
      return response.data.complaints;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch complaints');
    }
  }
);

export const createComplaintThunk = createAsyncThunk(
  'complaints/createComplaint',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await API.post('/complaints', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success(`Complaint logged! ID: ${response.data.complaint.complaintId}`);
      return response.data.complaint;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to register complaint';
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const updateComplaintStatusThunk = createAsyncThunk(
  'complaints/updateStatus',
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const response = await API.put(`/complaints/${id}/status`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success(`Complaint status updated to ${response.data.complaint.status}`);
      return response.data.complaint;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update status';
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

export const submitFeedbackThunk = createAsyncThunk(
  'complaints/submitFeedback',
  async ({ id, rating, feedback }, { rejectWithValue }) => {
    try {
      const response = await API.post(`/complaints/${id}/feedback`, { rating, feedback });
      toast.success('Rating & feedback submitted successfully!');
      return response.data.complaint;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to submit feedback';
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const complaintSlice = createSlice({
  name: 'complaints',
  initialState: {
    items: [],
    selectedComplaint: null,
    loading: false,
    error: null,
  },
  reducers: {
    setSelectedComplaint: (state, action) => {
      state.selectedComplaint = action.payload;
    },
    updateComplaintInState: (state, action) => {
      const updated = action.payload;
      const index = state.items.findIndex((item) => item._id === updated._id);
      if (index !== -1) {
        state.items[index] = updated;
      } else {
        state.items.unshift(updated);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchComplaints.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchComplaints.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create
      .addCase(createComplaintThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // Update Status
      .addCase(updateComplaintStatusThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Submit Feedback
      .addCase(submitFeedbackThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export const { setSelectedComplaint, updateComplaintInState } = complaintSlice.actions;
export default complaintSlice.reducer;
