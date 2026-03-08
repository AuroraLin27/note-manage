import axios from "axios";
import { message } from "antd";
import { store } from "../store";
import { removeToken } from "../store/modules/tokenSlice";

// 导入存储token的store

const baseURL = "/api";
const request = axios.create({
  baseURL,
  timeout: 5000,
});

request.interceptors.request.use(
  (config) => {
    // 实例化token的store
    // 如果store中存在token
    // config.headers.Authorization = token
    const state = store.getState();
    const token = state.token.token;
    if (token) {
      config.headers.Authorization = token;
    }
    return config;
  },
  (err) => {
    return Promise.reject(err);
  },
);

request.interceptors.response.use(
  (result) => {
    if (result.data.code === 0) {
      return result.data;
    }
    // 弹窗组件弹出异常result.data.message ? result.data.message : "服务异常"
    message.error(result.data.message || "服务异常");
    return Promise.reject(result.data);
  },
  (err) => {
    if (err.response?.status === 401) {
      message.error("登录已过期，请重新登录");
      store.dispatch(removeToken());
      window.location.href = "/login";
    } else {
      message.error(err.message || "网络请求失败");
    }
    return Promise.reject(err);
  },
);

export default request;
