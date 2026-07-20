function MemeForm({
  prompt,
  setPrompt,
  category,
  setCategory,
  handleGenerate,
  loading,
}) {
  const categories = [
    "Programming",
    "Office",
    "Cats",
    "Gaming",
    "Movies",
    "College",
    "Fitness",
  ];

  return (
    <>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border p-3 text-black border-amber-400 bg-amber-400 rounded mb-4"
      >
        {categories.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter meme topic..."
        className="w-full border p-3 rounded text-white"
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="mt-5 bg-blue-600 text-white px-5 py-2 rounded w-full"
      >
        {loading ? "Generating..." : "✨ Generate AI Meme"}
      </button>
    </>
  );
}

export default MemeForm;