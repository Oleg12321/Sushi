import axios from "axios";

export const api = axios.create({
  baseURL: "https://6980ab176570ee87d50ffe77.mockapi.io",
  headers: {
    "Content-Type": "application/json",
  },
});
