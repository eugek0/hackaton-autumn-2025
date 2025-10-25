// src/App.tsx
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import RouterWrapper from "@/core/router/RouterWrapper";
import { store } from "@/core/store";
import "@/core/styles/global.scss";
import "@/core/styles/normalize.scss";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <ConfigProvider>
          <RouterWrapper />
        </ConfigProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;