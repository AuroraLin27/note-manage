import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { message } from "antd";
import { useEffect } from "react";

const AuthRoute = ({ children }) => {
  // 获取token
  const token = useSelector((state) => state.token.token);

  useEffect(() => {
    if (!token) {
      message.warning("请先登录");
    }
  }, [token]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default AuthRoute;
