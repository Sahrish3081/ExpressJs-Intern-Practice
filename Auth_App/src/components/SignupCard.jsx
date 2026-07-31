import { useState } from "react";

export default function SignupCard() {
    const [formData, setFormData] = useState({ // Capital S ko small 's' kar diya
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");

    // 1. Save change in values
    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    }

  async  function handleSubmit(event) {
        event.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }
        let {username,email,password} = formData
        console.log(formData)
        const response = await fetch("http://localhost:8000/api/signup", {
         method: "POST",
          headers: {
        'Content-Type': 'application/json' // Tells the server to expect JSON
        },
         body: JSON.stringify({ username:username,email:email,password:password  }),
         });
        console.log(await response.json())
        setMessage("Account created successfully!"); // Success message add kiya
    
  
    }
  
    return (
        <div className="w-[420px] rounded-2xl bg-sky-950 border border-[#161f2b] p-8 shadow-lg">
            <h1 className="mb-4 text-3xl font-bold text-white">
                Create Account
            </h1>
            <form onSubmit={handleSubmit}>
                {/* UserName */}
                <div className="mb-3">
                    <label className="mb-2 block font-medium text-white">
                        Full Name
                    </label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange} // <-- onChange laga diya
                        placeholder="Enter your name"
                        className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 outline-none focus:border-[#2563EB]"
                        required
                    />
                </div>

                {/* User email */}
                <div className="mb-3">
                    <label className="mb-2 block font-medium text-white">
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange} // <-- onChange laga diya
                        placeholder="Enter your email"
                        className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 outline-none focus:border-[#2563EB]"
                        required
                    />
                </div>

                {/* Password */}
                <div className="mb-3">
                    <label className="mb-2 block font-medium text-white">
                        Password
                    </label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange} 
                        placeholder="Password"
                        className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 outline-none focus:border-[#2563EB]"
                        required
                    />
                </div>

                {/* Confirm Password */}
                <div className="mb-3">
                    <label className="mb-2 block font-medium text-white">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange} // <-- onChange laga diya
                        placeholder="Confirm password"
                        className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 outline-none focus:border-[#2563EB]"
                        required
                    />
                </div>

                {/* Button */}
                <button
                    type="submit"
                    className="w-full rounded-lg bg-[#2563EB] py-3 font-semibold text-white transition hover:bg-[#1e4ed4] mt-3 mb-3"
                >
                    Create Account
                </button>

                <div className="text-white mt-2 mb-2">
                    <p>{message}</p>
                </div>

                <p className="text-center text-[#64748B]">
                    Already have an account?{" "}
                    {/* HTML <a> tag ko React Router ke Link tag se badal diya taake page reload na ho */}
                    <a
                        href="/login"
                        className="font-semibold text-[#2563EB] hover:underline"
                    >
                        Login
                    </a>
                </p>
            </form>
        </div>
    );
}
