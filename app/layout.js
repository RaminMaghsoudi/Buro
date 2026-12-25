import GlobalLoading from "@/components/loading/GlobalLoading";
import MainHeader from "../components/header/main-header";
import "./globals.css";
import { Box } from "@mui/material";

export const metadata = {
  title: "Büro | Automation",
  description: "Create By nextJS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Box className="Wrapper">
          <GlobalLoading />
          <MainHeader />
          {children}
        </Box>
      </body>
    </html>
  );
}
