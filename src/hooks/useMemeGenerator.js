import { useState } from "react";
import { generateMeme } from "../services/ai";

export default function useMemeGenerator() {
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState("Programming");
  const [meme, setMeme] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!meme) return;
  
    try {
      await navigator.clipboard.writeText(meme);
  
      setCopied(true);
  
      setTimeout(() => {
        setCopied(false);
      }, 2000);
  
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    try {
      setLoading(true);
      setError("");

      const response = await generateMeme(
        `Generate a funny ${category} meme about "${prompt}".
         Keep it under 20 words.`
      );

      setMeme(response);
    } catch (err) {
      console.error(err);
      setError("Failed to generate meme.");
    } finally {
      setLoading(false);
    }
  };

  return {
    prompt,
    setPrompt,
    category,
    setCategory,
    meme,
    loading,
    error,
    handleGenerate,
    handleCopy,
    copied
  };
}