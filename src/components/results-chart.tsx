"use client";

import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type ChartPoint = {
  date: string;
  value: number;
};

export function ResultsChart({
  data,
  unit,
  refLow,
  refHigh,
}: {
  data: ChartPoint[];
  unit: string;
  refLow: number | null;
  refHigh: number | null;
}) {
  const values = data.map((d) => d.value);
  const dataMin = Math.min(...values, refLow ?? Infinity);
  const dataMax = Math.max(...values, refHigh ?? -Infinity);
  const padding = (dataMax - dataMin) * 0.15 || 1;

  const chartData = data.map((d) => ({
    ...d,
    band: refLow != null && refHigh != null ? [refLow, refHigh] : undefined,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <ComposedChart data={chartData} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          domain={[dataMin - padding, dataMax + padding]}
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          width={40}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const point = payload.find((p) => p.dataKey === "value");
            if (!point) return null;
            return (
              <div className="rounded-md border bg-popover px-3 py-2 text-sm shadow-md">
                <p className="text-muted-foreground">{label}</p>
                <p className="font-medium">
                  {point.value} {unit}
                </p>
              </div>
            );
          }}
        />
        {refLow != null && refHigh != null && (
          <Area
            dataKey="band"
            stroke="none"
            fill="var(--color-chart-2, #22c55e)"
            fillOpacity={0.12}
            isAnimationActive={false}
          />
        )}
        <Line
          type="monotone"
          dataKey="value"
          stroke="var(--color-chart-1, #2563eb)"
          strokeWidth={2}
          dot={{ r: 3 }}
          activeDot={{ r: 5 }}
          isAnimationActive={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
