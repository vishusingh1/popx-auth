import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <>
      {/* PUSH CONTENT DOWN */}
      <div className="" />

      <h2 className="text-2xl font-bold mb-2">
        Signin to your PopX account
      </h2>

      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <div className="space-y-3">
        <div>
          <label className="text-[#6C25FF] text-sm font-medium">
            Email Address
          </label>
          <input placeholder="Enter email address" className="w-full mt-1 px-4 py-2 rounded-lg border" />
        </div>

        <div>
          <label className="text-[#6C25FF] text-sm font-medium">
            Password
          </label>
          <input
            placeholder="Enter password"
            type="password"
            className="w-full mt-1 px-4 py-2 rounded-lg border"
          />
        </div>

        <button
          onClick={() => navigate("/account")}
          className="w-full mt-6 bg-[#CBCBCB] text-white py-3 rounded-lg font-medium"
        >
          Login
        </button>
      </div>
    </>
  );
}
