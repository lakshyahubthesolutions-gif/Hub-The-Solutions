import "./globals.css";
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from "next/font/google";
import NavbarHome from "./components/layouts/navbar/NavbarHome";
import FooterHome from "./components/layouts/footer/FooterHome";
import CursorFollower from "./components/layouts/ui/CursorFollower";
import SmoothScroll from "./components/layouts/ui/SmoothScroll";
import { MotionRoot } from "./components/layouts/ui/Motion";

// The three fonts are exposed as CSS variables and used through the
// font-display / font-body / font-code classes (see globals.css).
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-hts-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-hts-body",
  display: "swap",
});

const code = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-hts-code",
  display: "swap",
});

export const metadata = {
  title: "Hub The Solution",
  description: "Web Development Company",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${code.variable}`}
    >
      <body className="bg-mist selection:bg-orchid selection:text-white">
        <MotionRoot>
          <SmoothScroll />
          <CursorFollower />
          <NavbarHome />
          <main>{children}</main>
          <FooterHome />
        </MotionRoot>
      </body>
    </html>
  );
}
