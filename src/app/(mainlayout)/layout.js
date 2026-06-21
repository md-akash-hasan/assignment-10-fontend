import NavBarPage from "@/components/Nav";

export default function RootLayout({ children }) {
  return (
    <div>
      <NavBarPage />
      {children}
    </div>
  );
}
