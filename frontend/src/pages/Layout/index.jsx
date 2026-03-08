import { Layout, Menu, Popconfirm, Avatar, Space, message } from "antd";
import { useEffect } from "react";
import {
  SnippetsOutlined,
  AppstoreOutlined,
  UserOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useLocation, Outlet, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeInfo, setInfo } from "../../store/modules/userSlice";
import { removeToken } from "../../store/modules/tokenSlice";
import { userInfoSerivce } from "@/api/user";
import "./index.scss";

const { Header, Sider } = Layout;

const menuItem = [
  {
    label: "笔记管理",
    key: "/",
    icon: <SnippetsOutlined />,
  },
  {
    label: "笔记分类",
    key: "/note/category",
    icon: <AppstoreOutlined />,
  },
  {
    key: "/user",
    label: "个人中心",
    icon: <UserOutlined />,
    children: [
      { key: "/user/info", label: "基本资料" },
      { key: "/user/avatar", label: "更换头像" },
      { key: "/user/resetPassword", label: "重置密码" },
    ],
  },
];

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user.info);
  const selectedKey = location.pathname;

  useEffect(() => {
    const initUserInfo = async () => {
      if (!user || !user.username) {
        try {
          const res = await userInfoSerivce();
          dispatch(setInfo(res.data));
        } catch (err) {
          console.error("初始化用户信息失败", err);
          message.error("初始化用户信息失败");
        }
      }
    };
    initUserInfo();
  }, [dispatch, user]);

  const onLogout = () => {
    dispatch(removeToken());
    dispatch(removeInfo());
    message.success("退出成功");
    navigate("/login");
  };
  const onMenuClick = (route) => {
    const path = route.key;
    navigate(path);
  };
  return (
    <Layout>
      <Header>
        <div className="logo" />
        <div className="user-info">
          <Space size="middle">
            {/* 3. 动态显示用户名（优先显示昵称，没有则显示用户名） */}
            <span className="user-name">
              欢迎您：<strong>{user?.nickname || user?.username}</strong>
            </span>

            {/* 4. 动态显示头像，如果没有头像则显示默认图标 */}
            <Avatar size="large" src={user?.userPic} icon={<UserOutlined />} />

            <span className="user-logout">
              <Popconfirm
                title="是否确认退出？"
                onConfirm={onLogout}
                okText="退出"
                cancelText="取消"
              >
                <Space style={{ cursor: "pointer" }}>
                  <LogoutOutlined />
                  <span>退出</span>
                </Space>
              </Popconfirm>
            </span>
          </Space>
        </div>
      </Header>
      <Layout>
        <Sider width={200} className="site-layout-background">
          <Menu
            mode="inline"
            theme="dark"
            selectedKeys={selectedKey}
            items={menuItem}
            onClick={onMenuClick}
            style={{ height: "100%", borderRight: 0 }}
          ></Menu>
        </Sider>
        <Layout className="layout-content" style={{ padding: 20 }}>
          <Outlet />
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
