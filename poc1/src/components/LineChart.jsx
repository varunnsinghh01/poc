import { LineChart as ReLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", visits: 10, leaves: 3 },
  { day: "Tue", visits: 15, leaves: 2 },
  { day: "Wed", visits: 20, leaves: 5 },
  { day: "Thu", visits: 25, leaves: 1 },
  { day: "Fri", visits: 30, leaves: 4 },
  { day: "Sat", visits: 22, leaves: 2 },
  { day: "Sun", visits: 18, leaves: 3 },
];

const LineChart = () => (
  <ResponsiveContainer width="100%" height={300}>
    <ReLineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="visits" stroke="#8884d8" />
      <Line type="monotone" dataKey="leaves" stroke="#82ca9d" />
    </ReLineChart>
  </ResponsiveContainer>
);

export default LineChart;
