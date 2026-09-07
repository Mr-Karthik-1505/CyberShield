function NodeInfo({ node, onClose }) {
  if (!node) return null;

  const isBenign = node.attack === "BENIGN";

  return (
    <div className="absolute right-6 top-24 z-20 w-80 rounded-2xl border border-cyan-400/30 bg-slate-950/90 p-6 text-white shadow-2xl backdrop-blur-md">

      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-xl font-bold text-cyan-400">
          Node Details
        </h3>

        <button
          onClick={onClose}
          className="text-xl text-gray-400 transition hover:text-white"
        >
          ×
        </button>
      </div>

      <div className="space-y-4">

        <div>
          <p className="text-xs uppercase text-gray-500">
            Node ID
          </p>

          <p className="font-semibold">
            #{node.id}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase text-gray-500">
            Prediction
          </p>

          <p
            className={`text-lg font-bold ${
              isBenign
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {node.attack}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase text-gray-500">
            Confidence
          </p>

          <p className="text-lg font-semibold text-cyan-300">
            {node.confidence}%
          </p>
        </div>

        <div>
          <p className="text-xs uppercase text-gray-500">
            Status
          </p>

          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
              isBenign
                ? "bg-green-500/20 text-green-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {isBenign ? "SAFE" : "THREAT DETECTED"}
          </span>
        </div>

      </div>
    </div>
  );
}

export default NodeInfo;