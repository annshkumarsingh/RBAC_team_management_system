import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import { getUsers } from "../api/userApi";
import { getTeams } from "../api/teamApi";
import { getRoles } from "../api/roleApi";
import { assignRole } from "../api/membershipApi";
import type { Role, Team, User } from "../types";

function RoleAssignmentForm() {
  const [users, setUsers] = useState<User[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);

  const [userId, setUserId] = useState("");
  const [teamId, setTeamId] = useState("");
  const [roleIds, setRoleIds] = useState<string[]>([]);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setError("");

        const [userRes, teamRes, roleRes] = await Promise.all([
          getUsers(),
          getTeams(),
          getRoles(),
        ]);

        setUsers(userRes.data);
        setTeams(teamRes.data);
        setRoles(roleRes.data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to load form data"
        );
      }
    };

    loadData();
  }, []);

  const handleRoleChange = (roleId: string) => {
    setRoleIds((prev) => {
      if (prev.includes(roleId)) {
        return prev.filter((id) => id !== roleId);
      }

      return [...prev, roleId];
    });
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!userId || !teamId) {
      setError("Please select user and team");
      return;
    }

    try {
      setIsSubmitting(true);
      setMessage("");
      setError("");

      await assignRole({
        userId,
        teamId,
        roleIds,
      });

      setMessage("Role assigned successfully");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to assign role");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: 24,
        margin: 24,
        border: "1px solid #ddd",
        borderRadius: 12,
      }}
    >
      <h2>Assign Role to User in Team</h2>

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

      {message && (
        <div
          style={{
            padding: 12,
            marginBottom: 20,
            border: "1px solid #badbcc",
            background: "#d1e7dd",
            borderRadius: 8,
            color: "#0f5132",
          }}
        >
          {message}
        </div>
      )}

      <div style={{ marginBottom: 16 }}>
        <label>Select User</label>
        <br />

        <select
          value={userId}
          onChange={(event) => setUserId(event.target.value)}
          required
          style={{
            padding: 10,
            width: "100%",
            marginTop: 8,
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

      <div style={{ marginBottom: 16 }}>
        <label>Select Team</label>
        <br />

        <select
          value={teamId}
          onChange={(event) => setTeamId(event.target.value)}
          required
          style={{
            padding: 10,
            width: "100%",
            marginTop: 8,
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

      <div style={{ marginBottom: 16 }}>
        <h3>Select Roles</h3>

        {roles.map((role) => {
          const roleId = String(role._id || role.id);

          return (
            <label
              key={roleId}
              style={{
                display: "block",
                marginBottom: 8,
              }}
            >
              <input
                type="checkbox"
                checked={roleIds.includes(roleId)}
                onChange={() => handleRoleChange(roleId)}
              />{" "}
              {role.name}
            </label>
          );
        })}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Assigning..." : "Assign Role"}
      </button>
    </form>
  );
}

export default RoleAssignmentForm;