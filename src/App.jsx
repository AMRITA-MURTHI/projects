import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Categories from "./components/Categories";
import VideoGrid from "./components/VideoGrid";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <TopBar />
        <Categories />
        <VideoGrid />
      </div>
    </div>
  );
}
