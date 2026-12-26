export const inputStyle = "w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200";
export const buttonStyle = "w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-50";

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2">
      <div className="hidden flex-col justify-center bg-gradient-to-br from-blue-600 to-indigo-800 p-16 text-white lg:flex">
        <h2 className="text-5xl font-bold">SmartLife</h2>
        <p className="mt-4 text-xl">Never miss an important date again.</p>
        <ul className="mt-8 space-y-3 text-lg">
          <li>✓ Documents, warranties and insurance</li>
          <li>✓ Exam fees, bills and subscriptions</li>
          <li>✓ Functions, visits and plans</li>
        </ul>
      </div>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl sm:p-10">
          <p className="font-bold text-blue-600 lg:hidden">SmartLife</p>
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">{title}</h1>
          <p className="mb-6 mt-1 text-slate-500">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;