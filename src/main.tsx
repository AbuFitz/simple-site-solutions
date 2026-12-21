import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { captureAttribution } from "@/lib/attribution";
import { loadAnalytics } from "@/lib/analytics";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "@fontsource-variable/outfit/wght.css";
import "@fontsource-variable/figtree/wght.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "@fontsource-variable/funnel-display/wght.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource/dm-mono/400.css";
import "./index.css";
import "./styles/oss.css";
import "./styles/oss-pages.css";
import "./styles/oss-extra.css";
import "./styles/oss-home.css";
import "./styles/oss-inner.css";
import "./styles/oss-commerce.css";
import "./styles/v2.css";
import "./styles/nav.css";
import "./styles/content-showcases.css";
import "./styles/type-system.css";

captureAttribution();
loadAnalytics();
createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
