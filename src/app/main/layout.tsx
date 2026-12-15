//src/app/main/layout.tsx
import "./globals.css";
import MainNav from "../components/MainNavigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <MainNav/>
      </body>
    </html>
  );
}