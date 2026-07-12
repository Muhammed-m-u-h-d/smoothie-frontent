import axios from "axios";

const client = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export const getProducts = (category) =>
  client.get("/products", { params: category && category !== "all" ? { category } : {} });

export const createOrder = (payload) => client.post("/orders", payload);

export default client;
