import "@/styles/globals.css";
import { AppProvider } from "../context/AppContext";
import { ConfigProvider, theme } from "antd";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function AppContent({ Component, pageProps }) {
  const { theme: appTheme } = useContext(AppContext);

  return (
    <ConfigProvider
      theme={{
        algorithm: appTheme === "dark" ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <Component {...pageProps} />
    </ConfigProvider>
  );
}

export default function App({ Component, pageProps }) {
  return (
    <AppProvider>
      <AppContent Component={Component} pageProps={pageProps} />
    </AppProvider>
  );
}
