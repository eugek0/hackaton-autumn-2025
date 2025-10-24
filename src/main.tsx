import { createRoot } from "react-dom/client";
import RouterWrapper from "./core/router/RouterWrapper.tsx";
import { ConfigProvider } from "antd";
import { themeColors } from "./utils/themeColors.ts";
import ruRU from 'antd/locale/ru_RU';

createRoot(document.getElementById("root")!).render(
  <ConfigProvider
    locale={ruRU}
    theme={{
      token: {
        colorPrimary: themeColors.purple,
        colorInfo: themeColors.blue,
        colorSuccess: "#52c41a",
        colorWarning: themeColors.orange,
        colorError: "#ff4d4f",
        colorBgBase: themeColors.grey,
        colorTextBase: "#1f1f1f",
      },
    }}
  >
    <RouterWrapper />
  </ConfigProvider>
);
