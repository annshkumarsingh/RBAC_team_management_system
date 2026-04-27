import { useState } from "react";
import type { SubmitEvent } from "react";
import { createUser } from "../api/userApi";

interface CreateUserFormProps {
  onUserCreated?: () => void;
}

function CreateUserForm({ onUserCreated }: CreateUserFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError("Name and email are required");
      return;
    }

    try {
      setIsSubmitting(true);
      setMessage("");
      setError("");

      await createUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
      });

      setName("");
      setEmail("");
      setMessage("User created successfully");

      if (onUserCreated) {
        onUserCreated();
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to create user");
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
      <h2>Create User</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <div style={{ marginBottom: 12 }}>
        <label>Name</label>
        <br />
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter user name"
          style={{ padding: 10, width: "100%", marginTop: 6 }}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>Email</label>
        <br />
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter user email"
          style={{ padding: 10, width: "100%", marginTop: 6 }}
        />
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create User"}
      </button>
    </form>
  );
}

export default CreateUserForm;