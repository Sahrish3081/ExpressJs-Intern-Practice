export default function DashBoardCard() {
  return (
    <div className="w-[420px] rounded-2xl bg-sky-950 border border-[#161f2b] p-8 shadow-lg">

      <h1 className="mb-4 text-3xl font-bold text-white">
       Dashboard
      </h1>
      
      <h5 className="mb-4 text-3xl font-bold text-white">
       Welcome User

      </h5>
      <p className="mb-8 text-white leading-7">
       Congratulations 🎉 You have successfully logged into your account.


      </p>

      <div className="flex gap-4">

        <button
          className="rounded-lg bg-[#141d30] px-6 py-3 font-semibold text-white transition hover:bg-[#1b233b] w-[340px]"
        >
         Logout
        </button>

      </div>

    </div>
  );
}