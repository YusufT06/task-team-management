import { memo, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#6b7280', '#3b82f6', '#22c55e'];

const TaskChart = memo(({ stats }) => {
  const chartData = useMemo(
    () => [
      { name: 'Pending', value: stats.pending || 0 },
      { name: 'In Progress', value: stats.in_progress || 0 },
      { name: 'Completed', value: stats.completed || 0 },
    ],
    [stats]
  );

  const hasData = chartData.some((d) => d.value > 0);

  if (!hasData) {
    return (
      <div className="card flex items-center justify-center h-64">
        <p className="text-gray-500 dark:text-gray-400">No task data to display</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Task Distribution</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={4}
            dataKey="value"
            label={({ name, value }) => `${name}: ${value}`}
          >
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
});

TaskChart.displayName = 'TaskChart';
export default TaskChart;
