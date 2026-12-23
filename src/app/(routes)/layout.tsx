//src/app/layout.tsx
import { Theme } from "@radix-ui/themes";
import "../globals.css";
import "@radix-ui/themes/styles.css";


export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en">
      <body>
        <Theme>
          {children}
        </Theme>

      </body>
    </html>
  );
}