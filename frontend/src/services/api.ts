import axios from "axios";
import { RefactorRequest, RefactorResult } from "../types";

const API_BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const refactorCode = async (
  request: RefactorRequest
): Promise<RefactorResult> => {
  const response = await api.post("/api/refactor", request);
  return response.data;
};

export const getSupportedLanguages = async () => {
  const response = await api.get("/api/languages");
  return response.data;
};

export const healthCheck = async () => {
  const response = await api.get("/api/health");
  return response.data;
};
