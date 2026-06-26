import Footer from "@/components/Footer";
import NavBarPage from "@/components/Nav";

export default function RootLayout({ children }) {
  return (
    <div>
      <NavBarPage />
      {children}
      <Footer />
    </div>
  );
}
