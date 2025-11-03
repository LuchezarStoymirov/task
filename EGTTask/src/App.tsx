import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import PostsPage from "./pages/PostsPage/PostsPage";
import TasksPage from "./pages/TasksPage/TasksPage";

import NavBar from "./components/NavBar/NavBar";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/posts/:userId" element={<PostsPage />} />
        <Route path="/tasks" element={<TasksPage />} />
      </Routes>
    </>
  );
}

export default App;
