import React from "react";
import { Layout, Menu, Avatar, Typography, Space, Button, Tooltip } from "antd";
import {
  UserOutlined,
  MailOutlined,
  DashboardOutlined,
  TeamOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  AuditOutlined,
  ProjectOutlined,
} from "@ant-design/icons";
import { useAppSelector } from "@/core/hooks";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./sidebar.module.scss";
import {
  ANALYTICS_ROUTE,
  DASHBOARD_ROUTE,
  DIRECTORIES_ROUTE,
  PROFILE_ROUTE,
  PROJECTS_ROUTE,
} from "@/utils/routes";

const { Sider } = Layout;
const { Text } = Typography;

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onCollapse }) => {
  const profile = useAppSelector((state) => state.authSlice.profile);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleSidebar = () => {
    onCollapse(!collapsed);
  };

  const getSelectedKey = () => {
    const path = location.pathname;
    if (path === "/" || path === DASHBOARD_ROUTE) return ["1"];
    if (path === ANALYTICS_ROUTE) return ["2"];
    if (path === PROFILE_ROUTE) return ["3"];
    if (path === PROFILE_ROUTE) return ["4"];
    return ["1"];
  };

  const menuItems = [
    {
      key: "1",
      icon: <DashboardOutlined />,
      label: "Дашборд",
      path: DASHBOARD_ROUTE,
    },
    {
      key: "2",
      icon: <TeamOutlined />,
      label: "Аналитика",
      path: ANALYTICS_ROUTE,
    },
    {
      key: "3",
      icon: <AuditOutlined />,
      label: "Справочники",
      path: DIRECTORIES_ROUTE,
    },
    {
      key: "4",
      icon: <UserOutlined />,
      label: "Профиль",
      path: PROFILE_ROUTE,
    },
    {
      key: "5",
      icon: <ProjectOutlined />,
      label: "Проекты",
      path: PROJECTS_ROUTE,
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    const item = menuItems.find((menuItem) => menuItem.key === key);
    if (item) {
      navigate(item.path);
    }
  };

  return (
    <div className={styles.sidebarWrapper}>
      <Sider
        collapsible={false}
        collapsed={collapsed}
        theme="light"
        width={250}
        collapsedWidth={80}
        breakpoint="lg"
        className={styles.sidebar}
      >
        <div className={styles.sidebarTop}>
          <div className={styles.userInfo}>
            <Space direction={collapsed ? "vertical" : "horizontal"} size="small" align="center">
              {collapsed && profile ? (
                <Tooltip
                  title={
                    <div>
                      <div>
                        <strong>
                          {profile.name} {profile.lastname}
                        </strong>
                      </div>
                      <div>{profile.email}</div>
                    </div>
                  }
                  placement="right"
                >
                  <Avatar size="default" icon={<UserOutlined />} className={styles.userAvatar} />
                </Tooltip>
              ) : (
                <Avatar
                  size={collapsed ? "default" : "large"}
                  icon={<UserOutlined />}
                  className={styles.userAvatar}
                />
              )}
              {!collapsed && profile && (
                <div className={styles.userDetails}>
                  <Text strong className={styles.userName}>
                    {profile.name} {profile.lastname}
                  </Text>
                  <Text type="secondary" className={styles.userEmail}>
                    <MailOutlined style={{ marginRight: 4, fontSize: 12 }} />
                    {profile.email}
                  </Text>
                </div>
              )}
            </Space>
          </div>
          <Menu
            theme="light"
            selectedKeys={getSelectedKey()}
            mode="inline"
            className={styles.menu}
            onClick={handleMenuClick}
            items={menuItems.map((item) => ({
              key: item.key,
              icon: item.icon,
              label: collapsed ? (
                <Tooltip title={item.label} placement="right">
                  <span>{item.label}</span>
                </Tooltip>
              ) : (
                item.label
              ),
            }))}
          />
        </div>
        <div className={styles.collapseButtonContainer}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={toggleSidebar}
            className={styles.collapseButton}
          />
        </div>
      </Sider>
    </div>
  );
};
