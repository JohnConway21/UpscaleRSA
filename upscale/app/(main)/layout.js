import Navigation from "@/app/components/Navigation";

export default function MainLayout({ children }) {
  return (
    <div className="page-container">
      <Navigation />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
