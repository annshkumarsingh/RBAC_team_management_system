import { useEffect, useState } from "react";
import { getUsers } from "../api/userApi";
import { getTeams } from "../api/teamApi";
import { getUserPermissionsInTeam } from "../api/membershipApi";
import type { Permission, Role, Team, User } from "../types";

function Dashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);

  const [userSearch, setUserSearch] = useState("");
  const [teamSearch, setTeamSearch] = useState("");

  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedTeamId, setSelectedTeamId] = useState("");

  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);

  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingTeams, setLoadingTeams] = useState(false);
  const [loadingPermissions, setLoadingPermissions] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      try {
        setLoadingUsers(true);
        setError("");

        const res = await getUsers(userSearch);
        setUsers(res.data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to load users");
      } finally {
        setLoadingUsers(false);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [userSearch]);

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      try {
        setLoadingTeams(true);
        setError("");

        const res = await getTeams(teamSearch);
        setTeams(res.data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to load teams");
      } finally {
        setLoadingTeams(false);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [teamSearch]);

  useEffect(() => {
    const fetchPermissions = async () => {
      if (!selectedUserId || !selectedTeamId) {
        setPermissions([]);
        setRoles([]);
        return;
      }

      try {
        setLoadingPermissions(true);
        setError("");

        const res = await getUserPermissionsInTeam({
          userId: selectedUserId,
          teamId: selectedTeamId,
        });

        setPermissions(res.data.permissions);
        setRoles(res.data.roles);
      } catch (error) {
        setPermissions([]);
        setRoles([]);
        setError(
          error instanceof Error ? error.message : "Failed to load permissions"
        );
      } finally {
        setLoadingPermissions(false);
      }
    };

    fetchPermissions();
  }, [selectedUserId, selectedTeamId]);

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Team RBAC Dashboard</h1>

      {error && (
        <div
          style={{
            padding: 12,
            marginBottom: 20,
            border: "1px solid #f5c2c7",
            background: "#f8d7da",
            borderRadius: 8,
            color: "#842029",
          }}
        >
          {error}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        <div>
          <h2>Select User</h2>

          <input
            placeholder="Search user by name or email"
            value={userSearch}
            onChange={(event) => setUserSearch(event.target.value)}
            style={{
              padding: 10,
              width: "100%",
              marginBottom: 12,
            }}
          />

          {loadingUsers && <p>Loading users...</p>}

          <select
            value={selectedUserId}
            onChange={(event) => setSelectedUserId(event.target.value)}
            style={{
              padding: 10,
              width: "100%",
            }}
          >
            <option value="">Select user</option>

            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name} - {user.email}
              </option>
            ))}
          </select>
        </div>

        <div>
          <h2>Select Team</h2>

          <input
            placeholder="Search team"
            value={teamSearch}
            onChange={(event) => setTeamSearch(event.target.value)}
            style={{
              padding: 10,
              width: "100%",
              marginBottom: 12,
            }}
          />

          {loadingTeams && <p>Loading teams...</p>}

          <select
            value={selectedTeamId}
            onChange={(event) => setSelectedTeamId(event.target.value)}
            style={{
              padding: 10,
              width: "100%",
            }}
          >
            <option value="">Select team</option>

            {teams.map((team) => (
              <option key={team._id} value={team._id}>
                {team.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ marginTop: 32 }}>
        <h2>Assigned Roles</h2>

        {roles.length === 0 ? (
          <p>No roles assigned in this team.</p>
        ) : (
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {roles.map((role) => (
              <div
                key={role.id || role._id}
                style={{
                  padding: "10px 16px",
                  border: "1px solid #ddd",
                  borderRadius: 8,
                  background: "#f7f7f7",
                }}
              >
                {role.name}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: 32 }}>
        <h2>Permissions</h2>

        {loadingPermissions ? (
          <p>Loading permissions...</p>
        ) : permissions.length === 0 ? (
          <p>No permissions available.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {permissions.map((permission) => (
              <div
                key={permission.key}
                style={{
                  padding: 16,
                  border: "1px solid #ddd",
                  borderRadius: 10,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                }}
              >
                <h3>{permission.label}</h3>
                <p>{permission.key}</p>
                <small>{permission.description}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;