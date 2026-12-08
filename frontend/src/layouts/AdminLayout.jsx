import React, { useState } from "react";
import TopMenu from "../components/TopMenu";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  const [isShowSidebar, setIsShowSidebar] = useState(true);
  return (
    <>
      <div className="flex items-start ">
        <Sidebar isShowSidebar={isShowSidebar} />
        <div
          className={`${isShowSidebar ? "ml-60" : "ml-0"} grow transition-all duration-300`}
        >
          <TopMenu onShowSidebar={() => setIsShowSidebar(!isShowSidebar)} />
          <div className=" h-full min-h-screen p-5">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminLayout;
