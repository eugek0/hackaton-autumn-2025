import { createRoot } from "react-dom/client";
import RouterWrapper from "./core/router/RouterWrapper.tsx";
import { Provider } from "react-redux";
import { ConfigProvider } from "antd";
import ruRU from "antd/locale/ru_RU";
import { themeColors } from "./utils/themeColors.ts";
import { store } from "./core/store";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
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
  </Provider>
);
