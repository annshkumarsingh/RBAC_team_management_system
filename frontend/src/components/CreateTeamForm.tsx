import { useState } from "react";
import type { SubmitEvent } from "react";
import { createTeam } from "../api/teamApi";

interface CreateTeamFormProps {
  onTeamCreated?: () => void;
}

function CreateTeamForm({ onTeamCreated }: CreateTeamFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Team name is required");
      return;
    }

    try {
      setIsSubmitting(true);
      setMessage("");
      setError("");

      await createTeam({
        name: name.trim(),
        description: description.trim(),
      });

      setName("");
      setDescription("");
      setMessage("Team created successfully");

      if (onTeamCreated) {
        onTeamCreated();
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to create team");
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
      <h2>Create Team</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <div style={{ marginBottom: 12 }}>
        <label>Team Name</label>
        <br />

        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter team name"
          style={{
            padding: 10,
            width: "100%",
            marginTop: 6,
          }}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>Description</label>
        <br />

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Enter team description"
          rows={3}
          style={{
            padding: 10,
            width: "100%",
            marginTop: 6,
            resize: "vertical",
          }}
        />
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create Team"}
      </button>
    </form>
  );
}

export default CreateTeamForm;