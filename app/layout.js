import "./globals.css";

export const metadata = { title: "Student CRUD", description: "Next.js CRUD with Ant Design" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
