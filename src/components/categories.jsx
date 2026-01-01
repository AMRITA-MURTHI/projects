const categories = [
  "Music", "Movies", "Anime", "Gaming",
  "Tech & Gadgets", "Vlogs", "Education",
  "Comedy", "Lifestyle", "Food & Cooking"
];

export default function Categories() {
  return (
    <div className="categories">
      {categories.map(cat => (
        <button key={cat}>{cat}</button>
      ))}
    </div>
  );
}
