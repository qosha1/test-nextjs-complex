export const metadata = {
  title: 'Next.js Complex Test',
  description: 'Complex Next.js test with strict settings',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
