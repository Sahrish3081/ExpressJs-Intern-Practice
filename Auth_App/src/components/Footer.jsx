export default function Footer() {
  return (
    <footer className="border-t border-[#dbdee0] bg-white">
      <div className="mx-auto max-w-7xl px-6 py-6">

        <p className="text-center text-sm text-[#64748B]">
          © {new Date().getFullYear()} Auth System. All rights reserved.
        </p>

      </div>
    </footer>
  );
}