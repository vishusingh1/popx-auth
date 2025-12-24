import { ChevronLeft, ChevronRight, Home } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const steps = ["/", "/login", "/register", "/account"];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = steps.indexOf(location.pathname);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === steps.length - 1;

  const goPrev = () => {
    if (!isFirst) navigate(steps[currentIndex - 1]);
  };

  const goNext = () => {
    if (!isLast) navigate(steps[currentIndex + 1]);
  };

  return (
    <div className="fixed bottom-14 left-0 right-0 flex items-center justify-center gap-6">
      
      {/* LEFT */}
      <button onClick={goPrev}>
        <ChevronLeft
          size={20}
          className={isFirst ? "text-[#CBCBCB]" : "text-[#919191]"}
        />
      </button>

      {/* HOME */}
      <button onClick={() => navigate("/")}>
        <Home
          size={20}
          className={
            location.pathname === "/"
              ? "text-blue-600"
              : "text-gray-400"
          }
        />
      </button>

      <span className="text-sm text-gray-500">
        {currentIndex + 1} of {steps.length}
      </span>

      {/* RIGHT */}
      <button onClick={goNext}>
        <ChevronRight
          size={20}
          className={isLast ? "text-[#CBCBCB]" : "text-[#919191]"}
        />
      </button>
    </div>
  );
}
