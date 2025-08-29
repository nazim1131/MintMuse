import "./globals.css";

export const metadata = {
  title: "Mint Muse",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
