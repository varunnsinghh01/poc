import { Container, Grid } from "@mui/material";
import DashboardCards from "../components/DashboardCards";
import LineChart from "../components/LineChart";

const Dashboard = () => {
  return (
    <Container>
      <Grid container spacing={2} sx={{ mt: 4 }}>
        <DashboardCards title="Customers" count={10} />
        <DashboardCards title="Sites" count={5} />
        <DashboardCards title="Leaves" count={3} />
        <DashboardCards title="Admins" count={2} />
      </Grid>
      <LineChart />
    </Container>
  );
};

export default Dashboard;
