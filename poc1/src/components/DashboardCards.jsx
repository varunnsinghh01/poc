import { Card, CardContent, Typography, Grid } from "@mui/material";

const DashboardCards = ({ title, count }) => (
  <Grid item xs={12} sm={6} md={3}>
    <Card>
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="h4">{count}</Typography>
      </CardContent>
    </Card>
  </Grid>
);

export default DashboardCards;
