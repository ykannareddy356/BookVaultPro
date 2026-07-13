//import StatsGrid from "../components/StatsGrid";
import StatsGrid from "../features/dashboard/StatsGrid";

function Dashboard() {
  return (
    <>
      <h1>Welcome Back 👋</h1>
      <p>Your library overview</p>

      <StatsGrid />

      <h2 style={{ marginTop: "40px" }}>Recently Added Books</h2>
    </>
  );
}

export default Dashboard;