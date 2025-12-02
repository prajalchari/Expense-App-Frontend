import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../config/axios";

export const fetchUserExpenses = createAsyncThunk(
  "expense/fetchUserExpenses",
  async (undefined, { rejectWithValue }) => {
    try {
      const response = await axios.get("/api/expenses", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addExpense =createAsyncThunk("expense/addExpense", async({form,resetForm},{rejectWithValue})=>{
 

  try {
    const response = await axios.post('/api/expenses',form,{headers:{Authorization:localStorage.getItem('token')}})
    console.log("response in addExpense: ",response.data);
    resetForm();
    return response.data;
    
  } catch (err) {
    
    return rejectWithValue(err.response.data.error)
  }
})

const expenseSlice = createSlice({
  name: "expense",
  initialState: {
    data: [],
    errors: null,
    loading: false,
  },
  reducers: {
    resetExpense: (state) => {
      (state.data = []), (state.errors = null), (state.loading = false);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUserExpenses.fulfilled, (state, action) => {
      state.data = action.payload;
    
    })
    .addCase(addExpense.fulfilled,(state,action)=>{
      state.data.push(action.payload);
      state.errors=null;
    })
    .addCase(addExpense.rejected),(state,action)=>{
      state.errors = action.payload;
    }
  },
});
export default expenseSlice.reducer;
export const { resetExpense } = expenseSlice.actions;
