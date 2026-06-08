"use client";

import { useEffect, useState } from "react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    const savedProjects = JSON.parse(
      localStorage.getItem("projects") || "[]"
    );
    setProjects(savedProjects);
  }, []);

  return (
    <main style={{ padding: "30px" }}>
      <h1>Projects</h1>

      {projects.length === 0 ? (
        <p>No Projects Found</p>
      ) : (
        projects.map((project, index) => (
          <div
            key={index}
            style={{
              border: "2px solid white",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "15px",
            }}
          >
            <h3>{project.title}</h3>
            <p>Budget: {project.budget}</p>
            <p>{project.description}</p>
          </div>
        ))
      )}
    </main>
  );
}