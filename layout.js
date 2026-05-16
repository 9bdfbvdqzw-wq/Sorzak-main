
export const metadata = {
  title: "Rummy 500",
  description: "Fullscreen Rummy 500 App",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
