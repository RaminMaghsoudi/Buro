import Sidebar from "@/components/sidebar/side-bar";
import classess from "./page.module.css";

export const metadata = {
  title: "Büro | Automation",
  description: "Create By www.tessa24.us",
};

export default function RootLayout({ children }) {
  return (
    <main className="Apps">
      <Sidebar />
      {children}
    </main>
  );
}
