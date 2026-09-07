import { useState } from "react";
import {
  CloudArrowUpIcon,
  CircleStackIcon,
  ShieldExclamationIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

import Header from "../components/Header";
import SummaryCard from "../components/SummaryCard";
import AttackChart from "../components/AttackChart";
import PredictionTable from "../components/PredictionTable";
import LoadingSpinner from "../components/LoadingSpinner";
import api from "../services/api";
import { Link } from "react-router-dom";

function Dashboard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [predictions, setPredictions] = useState([]);

  const analyzeNetwork = async () => {
    if (!file) {
      alert("Please choose a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setResult(null);

      const response = await api.post("/predict", formData);

      // Store complete prediction result
      setResult(response.data);

      const predictions =
        response.data.predictions || [];

      setPredictions(predictions);

      // Store predictions
      sessionStorage.setItem(
        "cybershield_predictions",
        JSON.stringify(predictions)
      );

      // Store the REAL graph returned by FastAPI
      if (response.data.graph) {
        sessionStorage.setItem(
          "cybershield_graph",
          JSON.stringify(response.data.graph)
        );

        console.log(
          "REAL GRAPH STORED:",
          response.data.graph.nodes.length,
          "nodes,",
          response.data.graph.edges.length,
          "edges"
        );
      }
      // Store total number of rows
      sessionStorage.setItem(
        "cybershield_rows",
        String(response.data.rows)
      );

    } catch (err) {
      console.error(err);

      alert(
        "Prediction failed. Make sure the FastAPI backend is running."
      );

    } finally {
      setLoading(false);
    }
  };

  const attackTypes = result
    ? Object.keys(result.summary).length
    : 0;

  const topAttack = result
    ? Object.entries(result.summary).sort(
        (a, b) => b[1] - a[1]
      )[0]
    : null;

  const detectionRate = result
    ? (
        (
          (result.rows -
            (result.summary["BENIGN"] || 0)) /
          result.rows
        ) * 100
      ).toFixed(2)
    : "0.00";

  const getBadgeColor = (attack) => {
    if (attack === "BENIGN") {
      return "bg-green-500/20 text-green-400";
    }

    if (
      attack.includes("DDoS") ||
      attack.includes("DoS")
    ) {
      return "bg-red-500/20 text-red-400";
    }

    if (
      attack.includes("Bot") ||
      attack.includes("Patator")
    ) {
      return "bg-orange-500/20 text-orange-400";
    }

    if (
      attack.includes("Web") ||
      attack.includes("PortScan")
    ) {
      return "bg-purple-500/20 text-purple-400";
    }

    return "bg-cyan-500/20 text-cyan-400";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Header />

      <main className="mx-auto max-w-7xl px-8 py-16">

        {/* Hero */}

        <div className="mb-16 text-center">

          <h2 className="mb-5 text-5xl font-bold">
            AI-Powered Network Intrusion Detection
          </h2>

          <p className="mx-auto max-w-3xl text-lg text-gray-400">
            Upload a CSV file to analyze network traffic
            using the trained Graph Attention Network model.
          </p>

        </div>

        {/* Upload Card */}

        <div className="mx-auto mb-14 max-w-3xl rounded-3xl border border-slate-700 bg-slate-900 p-12 shadow-xl">

          <div className="flex flex-col items-center">

            <CloudArrowUpIcon
              className="mb-6 h-20 w-20 text-cyan-400"
            />

            <h3 className="mb-4 text-3xl font-semibold">
              Upload CSV
            </h3>

            <input
              type="file"
              accept=".csv"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
              className="mb-8 block w-full rounded-xl border border-slate-700 bg-slate-800 p-3"
            />

            <button
              onClick={analyzeNetwork}
              disabled={loading}
              className="rounded-xl bg-cyan-500 px-10 py-4 text-lg font-semibold transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Analyzing..."
                : "Analyze Network"}
            </button>

          </div>

        </div>

        {/* Loading */}

        {loading && (
          <div className="mb-10 rounded-3xl border border-cyan-500/20 bg-slate-900 shadow-xl">

            <LoadingSpinner />

          </div>
        )}

        {/* Results */}

        {result && !loading && (

          <>

            {/* Analysis Title */}

            <div className="mb-8">

              <h2 className="text-4xl font-bold text-cyan-400">
                Analysis Summary
              </h2>

              <p className="mt-2 text-gray-400">
                {result.filename}
              </p>

            </div>

            {/* Summary Cards */}

            <div className="mb-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

              <SummaryCard
                title="Total Flows"
                value={result.rows.toLocaleString()}
                icon={
                  <CircleStackIcon className="h-10 w-10" />
                }
                color="text-cyan-400"
              />

              <SummaryCard
                title="Attack Types"
                value={attackTypes}
                icon={
                  <ShieldExclamationIcon className="h-10 w-10" />
                }
                color="text-green-400"
              />

              <SummaryCard
                title="Top Attack"
                value={
                  topAttack
                    ? topAttack[0]
                    : "-"
                }
                icon={
                  <ExclamationTriangleIcon className="h-10 w-10" />
                }
                color="text-red-400"
              />

              <SummaryCard
                title="Detection Rate"
                value={`${detectionRate}%`}
                icon={
                  <ChartBarIcon className="h-10 w-10" />
                }
                color="text-yellow-400"
              />

            </div>

            {/* 3D Network Graph */}

            <div className="mb-10 flex justify-end">

              <Link
                to="/graph"
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-cyan-500/40"
              >
                🌐 Open 3D Network Graph
              </Link>

            </div>

            {/* Interactive Attack Distribution */}

            <div className="mb-10 rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">

              <h2 className="mb-8 text-4xl font-bold text-cyan-400">
                Interactive Attack Distribution
              </h2>

              <AttackChart
                summary={result.summary}
              />

            </div>

            {/* Attack Statistics */}

            <div className="mb-10 rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">

              <h2 className="mb-8 text-4xl font-bold text-cyan-400">
                Attack Statistics
              </h2>

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>

                    <tr className="border-b border-slate-700">

                      <th className="pb-4 text-left">
                        Attack Type
                      </th>

                      <th className="pb-4 text-right">
                        Count
                      </th>

                      <th className="pb-4 text-right">
                        Percentage
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {Object.entries(result.summary)
                      .sort((a, b) => b[1] - a[1])
                      .map(([attack, count]) => {

                        const percent = (
                          (count / result.rows) *
                          100
                        ).toFixed(2);

                        return (
                          <tr
                            key={attack}
                            className="border-b border-slate-800 transition hover:bg-slate-800/60"
                          >

                            <td className="py-4">

                              <span
                                className={`rounded-full px-3 py-1 text-sm font-semibold ${getBadgeColor(
                                  attack
                                )}`}
                              >
                                {attack}
                              </span>

                            </td>

                            <td className="py-4 text-right font-semibold">
                              {count.toLocaleString()}
                            </td>

                            <td className="py-4 text-right font-semibold text-cyan-400">
                              {percent}%
                            </td>

                          </tr>
                        );

                      })}

                  </tbody>

                </table>

              </div>

            </div>

            {/* Network Flow Predictions */}

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">

              <h2 className="mb-2 text-4xl font-bold text-cyan-400">
                Network Flow Predictions
              </h2>

              <p className="mb-8 text-gray-400">
                Sample predictions generated by the Graph Attention Network.
              </p>

              <PredictionTable
                predictions={
                  result.sample_predictions
                }
              />

            </div>

          </>

        )}

      </main>

    </div>
  );
}

export default Dashboard;