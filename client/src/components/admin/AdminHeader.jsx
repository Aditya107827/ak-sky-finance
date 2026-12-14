
export default function AdminHeader() {
  return (
    <header className="flex min-h-20 items-center justify-between border-b border-gray-200 bg-white px-6 pl-20 md:px-8">
      <div>
        <h2 className="text-lg font-bold text-[#102b4e]">
          Admin Dashboard
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Welcome to AK Sky Finance Admin
        </p>
      </div>

      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-[#102b4e]">
        A
      </div>
    </header>
  );
}
