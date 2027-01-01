export const metadata = {
  title: "Home",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, background: "#ffffff", color: "#000000" }}>
        {children}
      </body>
    </html>
  );
}
