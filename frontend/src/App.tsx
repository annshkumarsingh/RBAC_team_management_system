import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import RoleAssignmentForm from "./components/RoleAssignmentForm";
import CreateUserForm from "./components/CreateUserForm";
import CreateTeamForm from "./components/CreateTeamForm";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshData = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <>
      <CreateUserForm onUserCreated={refreshData} />

      <CreateTeamForm onTeamCreated={refreshData} />

      <RoleAssignmentForm key={`role-form-${refreshKey}`} />

      <Dashboard key={`dashboard-${refreshKey}`} />
    </>
  );
}

export default App;