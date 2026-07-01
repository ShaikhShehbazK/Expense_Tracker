import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => (
  <div className="min-h-screen bg-[#fafafa] dark:bg-gray-950 flex flex-col transition-colors duration-200">
    <Navbar />
    <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-6 pb-24">
      <Outlet />
    </main>
  </div>
);

export default Layout;
