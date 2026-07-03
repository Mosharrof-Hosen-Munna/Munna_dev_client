import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <>
      <header>
        <h2>My Website</h2>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>© 2026</footer>
    </>
  );
};

export default MainLayout;