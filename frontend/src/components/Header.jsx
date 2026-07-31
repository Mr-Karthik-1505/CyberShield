import { ShieldCheckIcon } from "@heroicons/react/24/outline";

function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <ShieldCheckIcon className="h-10 w-10 text-cyan-400" />

          <div>
            <h1 className="text-3xl font-bold text-cyan-400">
              CyberShield
            </h1>

            <p className="text-sm text-gray-400">
              Graph Attention Network Intrusion Detection System
            </p>
          </div>
        </div>

        <div className="rounded-full bg-green-500/20 px-4 py-2 text-sm text-green-400">
          Backend Connected
        </div>
      </div>
    </header>
  );
}

export default Header;