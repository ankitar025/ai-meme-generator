function MemeCard({
  meme,
  category,
  copied,
  onCopy,
}) {
  if (!meme) return null;

  return (
    <div className="mt-8 border text-white rounded-xl p-5 bg-gray-50">

      <p className="text-blue-600 font-semibold">
        Category : {category}
      </p>

      <h2 className="text-2xl font-bold mt-2 text-black">
        🤖 AI Generated Meme
      </h2>

      <p className="mt-4 text-lg text-black">
        {meme}
      </p>

      <button
        onClick={onCopy}
        className="mt-5 bg-green-600 text-white px-4 py-2 rounded"
      >
        📋 Copy Meme
      </button>

      {copied && (
        <p className="text-green-600 mt-3">
          ✅ Copied Successfully!
        </p>
      )}
    </div>
  );
}

export default MemeCard;