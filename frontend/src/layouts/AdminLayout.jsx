import React, { useEffect, useState } from "react";
import TopMenu from "../components/TopMenu";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  const [isShowSidebar, setIsShowSidebar] = useState(() =>
    typeof window === "undefined" ? true : window.innerWidth >= 1024
  );

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsShowSidebar(true);
      if (window.innerWidth < 1024) setIsShowSidebar(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex min-h-screen items-start bg-[#f8f7fc]">
      {isShowSidebar && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsShowSidebar(false)}
          className="fixed inset-0 z-30 bg-[#211d45]/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <Sidebar
        isShowSidebar={isShowSidebar}
        onNavigate={() => {
          if (window.innerWidth < 1024) setIsShowSidebar(false);
        }}
      />

      <div
        className={`min-w-0 grow transition-[margin] duration-300 ${
          isShowSidebar ? "lg:ml-64" : "ml-0"
        }`}
      >
        <TopMenu onShowSidebar={() => setIsShowSidebar((current) => !current)} />
        <main className="h-full min-h-screen min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
