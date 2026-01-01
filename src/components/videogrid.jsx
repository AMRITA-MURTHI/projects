import VideoCard from "./VideoCard";


const videos = [
  { title: "BEST HAUNTED PLACES TO VISIT IN 2026", views: "500K" },
  { title: "HOW TO CREATE A YOUTUBE CHANNEL", views: "900k" },
  { title: "DAY IN MY LIFE", views: "600K" },
  { title: "How I Built My home", views: "400K" },
];

export default function VideoGrid() {
  return (
    <div className="grid">
      {videos.map((v, i) => (
        <VideoCard key={i} {...v} />
      ))}
    </div>
  );
}
                 