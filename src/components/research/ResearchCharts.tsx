import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { ModelMetricRow, CounterfactualCategoryResult } from '../../types/research';

interface ModelComparisonChartProps {
  data: ModelMetricRow[];
}

export const ModelComparisonChart: React.FC<ModelComparisonChartProps> = ({ data }) => {
  const chartData = data.map((d) => ({
    name: d.modelName.replace(/\s\(.*\)/, ''),
    Pearson: d.pearson ?? 0,
    Spearman: d.spearman ?? 0,
    F1: d.decisionF1 ?? 0,
  }));

  return (
    <div className="h-72 w-full pt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E7E9E3" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#777C75', fontSize: 11 }}
            angle={-12}
            textAnchor="end"
            interval={0}
          />
          <YAxis
            domain={[0, 1]}
            tick={{ fill: '#777C75', fontSize: 11 }}
            tickFormatter={(v) => v.toFixed(1)}
          />
          <RechartsTooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E7E9E3',
              borderRadius: '8px',
              fontSize: '12px',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
            }}
          />
          <Legend
            verticalAlign="top"
            align="right"
            wrapperStyle={{ fontSize: '11px', paddingBottom: '8px' }}
          />
          <Bar dataKey="Pearson" fill="#476B55" radius={[4, 4, 0, 0]} name="Pearson r" />
          <Bar dataKey="Spearman" fill="#777C75" radius={[4, 4, 0, 0]} name="Spearman ρ" />
          <Bar dataKey="F1" fill="#A66B22" radius={[4, 4, 0, 0]} name="Decision F1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

interface CounterfactualChartProps {
  data: CounterfactualCategoryResult[];
}

export const CounterfactualChart: React.FC<CounterfactualChartProps> = ({ data }) => {
  const chartData = data.map((d) => ({
    category: d.categoryLabel.slice(0, 20),
    Sensitivity: d.sensitivityRate ?? 0,
    'False Negatives': d.falseNegativeRate ?? 0,
  }));

  return (
    <div className="h-72 w-full pt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E7E9E3" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            unit="%"
            tick={{ fill: '#777C75', fontSize: 11 }}
          />
          <YAxis
            dataKey="category"
            type="category"
            tick={{ fill: '#252923', fontSize: 11 }}
            width={130}
          />
          <RechartsTooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E7E9E3',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend
            verticalAlign="top"
            align="right"
            wrapperStyle={{ fontSize: '11px', paddingBottom: '8px' }}
          />
          <Bar
            dataKey="Sensitivity"
            fill="#476B55"
            stackId="a"
            radius={[0, 0, 0, 0]}
            name="Sensitivity % (Correctly Flagged)"
          />
          <Bar
            dataKey="False Negatives"
            fill="#B4534B"
            stackId="a"
            radius={[0, 4, 4, 0]}
            name="False Negative %"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
