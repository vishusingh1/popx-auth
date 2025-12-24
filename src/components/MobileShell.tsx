import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";

export default function MobileShell() {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center overflow-hidden">
      {/* App width */}
      <div className="w-full max-w-[370px] min-h-screen relative flex flex-col">

        {/* MAIN CARD */}
        <div className="flex-1 px-4 pt-10 pb-28">
          <div className="min-h-[80vh] bg-[#F7F8F9] shadow-md rounded-lg p-6 flex flex-col justify-start">
            <Outlet />
          </div>
        </div>

        {/* BOTTOM NAV OUTSIDE CARD */}
        <BottomNav />
      </div>
    </div>
  );
}
