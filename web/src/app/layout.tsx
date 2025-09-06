export const metadata = {
  title: "AnimalBackHome",
  description: "Retrouver son animal plus vite",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-white text-slate-800">
        <header className="border-b">
          <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
            <span className="font-semibold">AnimalBackHome</span>
            <nav className="text-sm text-slate-500">Prototype</nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
      </body>
    </html>
  );
}
