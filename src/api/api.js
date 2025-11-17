// api.js
import axios from "axios";

class AxiosClient {
  constructor() {
    this.client = axios.create({
      baseURL: "http://localhost:3000/api",
    });

    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem("token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        const status = error.response?.status;

        if (status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }

        return Promise.reject(error);
      }
    );
  }

  getInstance() {
    return this.client;
  }
}

const axiosClient = new AxiosClient().getInstance();


class AuthApi {
  login(data) {
    return axiosClient.post("/auth/signin", data);
  }

  register(data) {
    return axiosClient.post("/auth/signup", data);
  }

  verifyCode(data) {
    return axiosClient.post("/auth/verifycode", data);
  }
}


class UserApi {
  getProfile() {
    return axiosClient.get("/user/profile");
  }
}


class StoreApi {
  getItems() {
    return axiosClient.get("/store");
  }

  createItem(data) {
    return axiosClient.post("/store", data);
  }

  updateItem(id, data) {
    return axiosClient.put(`/store/${id}`, data);
  }

  deleteItem(id) {
    return axiosClient.delete(`/store/${id}`);
  }
}

export const storeApi = new StoreApi();
export const authApi = new AuthApi();
export const userApi = new UserApi();
