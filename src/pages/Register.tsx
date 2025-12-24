import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const FIELDS = [
  ["Full Name", "Enter full name"],
  ["Phone number", "Enter phone number"],
  ["Email address", "Enter email address"],
  ["Password", "Enter password", "password"],
  ["Company name", "Enter company name"],
];


  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Create your PopX account
      </h2>

      <div className="space-y-3">
        {FIELDS.map(([label, placeholder, type = "text"]) => (
          <div key={label}>
            <label className="text-[#6C25FF] text-sm font-medium">
              {label}
              {label !== "Company name" && (
                <span className="text-red-500"> *</span>
              )}
            </label>

            <input
              type={type}
              placeholder={placeholder}
              className="w-full mt-1 px-4 py-2 rounded-lg border
                         focus:outline-none focus:border-[#6C25FF]"
            />
          </div>
        ))}

        <div>
          <p className="text-sm font-medium mb-2">
            Are you an Agency? <span className="text-red-500">*</span>
          </p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" defaultChecked /> Yes
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" /> No
            </label>
          </div>
        </div>

        <button
          onClick={() => navigate("/account")}
          className="w-full mt-6 bg-[#6C25FF] text-white py-3 rounded-lg font-medium"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
