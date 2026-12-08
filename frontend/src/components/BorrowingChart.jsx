import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { use30DaysAgoReport } from "../hooks/use30DaysAgoReport";

function BorrowingChart() {
  const { data, isLoading } = use30DaysAgoReport();

  return (
    <div className="h-80">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-800">Borrowing Activity</h2>
        <p className="text-sm text-slate-400">Books borrowed during the last 30 days</p>
      </div>
      {isLoading ? (
        <div className="grid h-60 place-items-center text-sm text-slate-400">Loading chart...</div>
      ) : (
        <ResponsiveContainer width="100%" height="80%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(date) => date.slice(5)} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip labelFormatter={(date) => `Date: ${date}`} />
            <Line type="monotone" dataKey="totalBorrowed" name="Borrowed" stroke="#334155" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default BorrowingChart;
