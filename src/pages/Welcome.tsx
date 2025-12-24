import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <>
      {/* TOP EMPTY SPACE */}
      <div className="h-96" />

      <h1 className="text-2xl font-bold text-gray-900">
        Welcome to PopX
      </h1>

      <p className="text-gray-500 mt-2">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Reprehenderit, perferendis.
      </p>

      <button
        onClick={() => navigate("/register")}
        className="w-full mt-6 bg-[#6C25FF] text-white py-3 rounded-lg font-medium"
      >
        Create Account
      </button>

      <button
        onClick={() => navigate("/login")}
        className="w-full mt-3 bg-[#6C25FF4B] text-[#1D2226] py-3 rounded-lg font-medium"
      >
        Already Registered? Login
      </button>
    </>
  );
}
