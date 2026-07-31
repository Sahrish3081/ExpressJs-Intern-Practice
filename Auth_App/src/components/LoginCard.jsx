import { useState } from "react";

export default function LoginCard(){
  
const [formData , setFormData]=useState({
    email:"",
    password:""
})

const [message, setMessage]=useState(null);


  function handleChange(event) {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    }
 async   function handleSubmit(event){
      event.preventDefault();
       if (!formData.email || !formData.password) {
      setMessage("All fields are required.");
      return;
    }
      let {email, password}= formData;
      try{
        const response=  await fetch("http://localhost:8000/api/login",{
        method:"POST",
        headers:{
            'Content-type':"application/json"
        },
        body: JSON.stringify({email:email,password:password})
         });
        console.log(await response.json());
      }
     catch(err){
      console.log(err)
     }
      
      console.log(formData);

        setMessage("Login Successfully.");

    }

    return(
        <div className="w-[420px] rounded-2xl bg-sky-950 border border-[#161f2b] p-8 shadow-lg">
            <h1 className="mb-4 text-3xl font-bold text-white">
              Welcome Back
            </h1>

        <form onSubmit={handleSubmit}>
              {/* Email */}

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
                    {/* Button */}
                <button
                    type="submit"
                    className="w-full rounded-lg bg-[#2563EB] py-3 font-semibold text-white transition hover:bg-[#1e4ed4] mt-3 mb-3"
                >
                   Login
                </button>

                 <div className="text-white mt-2 mb-2">
                    <p>{message}</p>
                </div>
                  <p className="text-center text-[#64748B]">
                   Don't have an account?{" "}
                    {/* HTML <a> tag ko React Router ke Link tag se badal diya taake page reload na ho */}
                    <a
                        href="/signup"
                        className="font-semibold text-[#2563EB] hover:underline"
                    >
                        Signup
                    </a>
                </p>
        </form>

        </div>
    )
}