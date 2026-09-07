function NodeInfoPanel({ node, onClose }) {
  if (!node) return null;

  return (
    <div className="absolute top-5 right-5 z-20 w-80 rounded-2xl border border-cyan-400/30 bg-slate-950/95 p-6 shadow-2xl backdrop-blur-md">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between">

        <div>
          <p className="text-sm uppercase tracking-wider text-gray-400">
            Network Node
          </p>

          <h2 className="text-2xl font-bold text-cyan-400">
            Node #{node.id}
          </h2>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg px-3 py-2 text-xl text-gray-400 transition hover:bg-slate-800 hover:text-white"
        >
          ×
        </button>

      </div>

      {/* Attack */}
      <div className="mb-4 rounded-xl border border-slate-700 bg-slate-900 p-4">

        <p className="mb-1 text-sm text-gray-400">
          Attack Type
        </p>

        <p
          className={`text-xl font-bold ${
            node.attack === "BENIGN"
              ? "text-green-400"
              : "text-red-400"
          }`}
        >
          {node.attack}
        </p>

      </div>

      {/* Confidence */}
      <div className="mb-4 rounded-xl border border-slate-700 bg-slate-900 p-4">

        <p className="mb-1 text-sm text-gray-400">
          Prediction Confidence
        </p>

        <p className="text-2xl font-bold text-cyan-400">
          {node.confidence}%
        </p>

      </div>

      {/* Node Type */}
      <div className="mb-4 rounded-xl border border-slate-700 bg-slate-900 p-4">

        <p className="mb-1 text-sm text-gray-400">
          Node Type
        </p>

        <p className="text-lg font-semibold text-white">
          {node.hub ? "Cluster Hub" : "Network Flow"}
        </p>

      </div>

      {/* Position */}
      <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">

        <p className="mb-2 text-sm text-gray-400">
          3D Position
        </p>

        <div className="grid grid-cols-3 gap-2 text-center">

          <div>
            <p className="text-xs text-gray-500">X</p>
            <p className="text-sm text-cyan-300">
              {Number(node.x).toFixed(2)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Y</p>
            <p className="text-sm text-cyan-300">
              {Number(node.y).toFixed(2)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Z</p>
            <p className="text-sm text-cyan-300">
              {Number(node.z).toFixed(2)}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default NodeInfoPanel;