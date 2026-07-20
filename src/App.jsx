import Header from "./components/Header";
import MemeForm from "./components/MemeForm";
import MemeCard from "./components/MemeCard";
import Loader from "./components/Loader";
import useMemeGenerator from "./hooks/useMemeGenerator";

function App() {
  const {
    prompt,
    setPrompt,
    category,
    setCategory,
    meme,
    loading,
    handleGenerate,
    copied,
    handleCopy,
  } = useMemeGenerator();

  return (
    <div className="min-h-screen bg-[#0F172A] flex justify-center items-center">
      <div className="bg-[#1E293B] p-8 rounded-xl shadow-lg w-[600px]">
        <Header />

        <MemeForm
          prompt={prompt}
          setPrompt={setPrompt}
          category={category}
          setCategory={setCategory}
          handleGenerate={handleGenerate}
          loading={loading}
        />

        {loading && <Loader />}

        {!loading && meme && (
          <MemeCard
            meme={meme}
            category={category}
            copied={copied}
            onCopy={handleCopy}
          />
        )}
      </div>
    </div>
  );
}

export default App;
