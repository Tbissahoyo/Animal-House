//src/app/main/layout.tsx
import "@/app/globals.css";
import MainNav from "@/app/components/MainNavigation"; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className = {'p-4'}>
        
        {children}
        <MainNav/>
      </body>
    </html>
  );
}