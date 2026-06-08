"use client";

import { useState } from "react";

export default function PostProjectPage() {
  const [title, setTitle] = useState("");
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");

  const createProject = async () => {
    const project = {
      title,
      budget,
      description,
    };

    try {
      const response = await fetch(
        "http://127.0.0.1:8080/projects",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(project),
        }
      );

      if (response.ok) {
        alert("Project Created!");

        setTitle("");
        setBudget("");
        setDescription("");
      } else {
        alert("Failed to create project");
      }
    } catch (error) {
      console.error(error);
      alert("Backend connection error");
    }
  };

  return (
    <main style={{ padding: "20px" }}>
      <h1>Post Project</h1>

      <input
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Budget"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <button
        onClick={createProject}
        className="border rounded-lg px-5 py-2"
      >
        Create Project
      </button>
    </main>
  );
}



