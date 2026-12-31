import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";

export const getUsers = createAsyncThunk(
    "user/getUsers",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/User/Index");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||error.response?.data ||error.message
            );
        }
    }
);
