// src/components/Main/Main.tsx
import React, { useState } from 'react';
import { Layout } from 'antd';
import { Sidebar } from '../Sidebar/Sidebar';
import styles from './styles.module.scss';

const { Content } = Layout;

interface MainProps {
  children: React.ReactNode;
}

export const Main: React.FC<MainProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSidebarCollapse = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
  };

  return (
    <main className={styles["main"]}>
      <Layout className={styles["layout"]}>
        <Sidebar collapsed={sidebarCollapsed} onCollapse={handleSidebarCollapse} />
        
        <Content className={styles["content"]}>
          <div className={styles["content-inner"]}>
            {children}
          </div>
        </Content>
      </Layout>
    </main>
  );
};