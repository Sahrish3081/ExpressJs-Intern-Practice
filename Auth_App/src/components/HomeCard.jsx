
export default function HomeCard() {
  return (
    <div className="w-[420px] rounded-2xl bg-sky-950 border border-[#161f2b] p-8 shadow-lg">

      <h1 className="mb-4 text-3xl font-bold text-white mb-1">
        Secure Authentication System
      </h1>

      <p className="mb-8 text-white leading-7">
        Learn Express Authentication with SQLite, bcrypt and
        modern backend architecture.
      </p>

      <div className="flex gap-4">

        <button
          className="rounded-lg bg-[#141d30] px-6 py-3 font-semibold text-white transition hover:bg-[#1b233b]"
        >
          Create Account
        </button>

        <button
          className="rounded-lg border border-[#041539] px-6 py-3 font-semibold text-[#4e628d] transition hover:bg-[#172b54] hover:text-white"
        >
          Login
        </button>

      </div>

    </div>
  );
}