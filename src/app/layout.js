import "./globals.css";

export const metadata = {
  title: "Foliage — Plants for your home",
  description: "Hand-picked indoor plants, delivered with care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
