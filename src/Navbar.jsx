export default function Navbar() {
  return (
    <div className="flex justify-between items-center p-6 bg-[#0F172A] shadow-lg">
      <h2 className="text-xl font-semibold text-white">
        Welcome Back 👋
      </h2>

      <div className="bg-gradient-to-r from-green-500 to-emerald-600 
                      px-6 py-3 rounded-xl shadow-2xl text-white">
        💵 Balance: ₹1,25,000
      </div>
    </div>
  );
}
