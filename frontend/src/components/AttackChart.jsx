import React from "react";
import ReactECharts from "echarts-for-react";

function AttackChart({ summary }) {
  if (!summary) return null;

  const data = Object.entries(summary).map(([name, value]) => ({
    name,
    value,
  }));

  const option = {
    backgroundColor: "transparent",

    tooltip: {
      trigger: "item",
      formatter: (params) => `
        <b>${params.name}</b><br/>
        Flows : ${params.value.toLocaleString()}<br/>
        Share : ${params.percent}%
      `,
    },

    legend: {
      type: "scroll",
      orient: "vertical",
      right: 10,
      top: "center",
      textStyle: {
        color: "#ffffff",
        fontSize: 13,
      },
    },

    series: [
      {
        name: "Attack Distribution",
        type: "pie",

        radius: ["38%", "82%"],

        center: ["38%", "50%"],

        avoidLabelOverlap: false,

        padAngle: 2,

        itemStyle: {
          borderRadius: 8,
          borderColor: "#0f172a",
          borderWidth: 2,
          shadowBlur: 25,
          shadowColor: "rgba(0,255,255,.35)",
        },

        label: {
          color: "#ffffff",
          fontSize: 13,
          formatter: "{b}\n{d}%",
        },

        labelLine: {
          length: 20,
          length2: 12,
        },

        emphasis: {
          scale: true,
          scaleSize: 15,
        },

        animationType: "scale",

        animationDuration: 1200,

        animationEasing: "elasticOut",

        data,
      },
    ],
  };

  return (
    <ReactECharts
      option={option}
      style={{
        width: "100%",
        height: "600px",
      }}
    />
  );
}

export default AttackChart;