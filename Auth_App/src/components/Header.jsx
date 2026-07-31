export default function Header() {
  return (
    <header className=" bg-sky-950 border-b border-[#E2E8F0] shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white cursor-pointer">
          Auth System
        </h1>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center gap-8 text-white font-medium">

            <li>
              <a
                href="/"
                className="transition duration-200 hover:text-[#F8FAFC] hover:underline"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="/login"
                className="transition duration-200 hover:text-[#F8FAFC] hover:underline"
              >
                Login
              </a>
            </li>

            <li>
              <a
                href="/signup"
                className="rounded-md bg-white px-5 py-2 text-[#061b48] transition duration-200 hover:bg-[#F8FAFC]"
              >
                Signup
              </a>
            </li>

            <li>
              <a
                href="/dashboard"
                className="transition duration-200 hover:text-[#F8FAFC] hover:underline"
              >
                Dashboard
              </a>
            </li>

          </ul>
        </nav>

      </div>
    </header>
  );
}