function SummaryCard({ title, value, icon, color }) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/20 transition">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-gray-400 text-sm">
            {title}
          </p>

          <h2 className={`text-3xl font-bold mt-2 ${color}`}>
            {value}
          </h2>

        </div>

        <div className="text-cyan-400">
          {icon}
        </div>

      </div>

    </div>
  );
}

export default SummaryCard;