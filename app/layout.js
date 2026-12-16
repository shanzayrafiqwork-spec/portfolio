
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Shanzay Rafiq | Full-Stack Web Developer",
  description:
    "Portfolio of Shanzay Rafiq, Full-Stack Web Developer specializing in React, Next.js, JavaScript and MERN stack.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
