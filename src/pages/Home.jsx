import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ProjectForm from "../components/ProjectForm";
import ProjectList from "../components/ProjectList";

function Home() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  function handleAddProject(project) {
    setProjects([...projects, project]);
  }

  const filteredProjects = projects.filter(project =>
  project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  project.description.toLowerCase().includes(searchTerm.toLowerCase())
);

  return (
    <div className="container">
      <SearchBar onSearch={setSearchTerm} />
      <ProjectForm onAdd={handleAddProject} />
      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default Home;