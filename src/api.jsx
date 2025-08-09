import axios from "axios";


export const api = axios.create({
  baseURL: "http://localhost:4000/api", // your backend URL here
  timeout: 5000,
});
