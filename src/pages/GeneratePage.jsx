import React, { useState } from "react";
import IdeaForm from "../components/IdeaForm";
import ImagePreview from "../components/ImagePreview";
import InkLoader from "../components/InkLoader";

const GeneratePage = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleGenerate = async (prompt) => {
    try {
      setLoading(true);
      setErr("");
      setImage(null);

      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
          "HTTP-Referer": "http://localhost:5173/",
          "X-Title": "AI Tattoo Generator",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash-image-preview:free",
          messages: [
            {
              role: "user",
              content: `Create a unique tattoo design based on this idea: "${prompt}". 
The tattoo style must be clean, high contrast, and suitable for body ink. 
Prefer vibrant, colorful designs with detailed line art and shading. 
Avoid text and backgrounds.
              `,
            },
          ],
          modalities: ["image", "text"],
        }),
      });

      const data = await res.json();
      console.log(data);
      const imageUrl = data?.choices?.[0]?.message?.images?.[0]?.image_url.url;

      if (!imageUrl) throw new Error("No images returned by the model.");

      setImage(imageUrl);
      console.log(imageUrl);
    } catch (error) {
      console.log(error);
      setErr(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <IdeaForm onGenerate={handleGenerate} />
      <div>
        {loading ? (
          <InkLoader label={"Drawing your Tattoo..."} />
        ) : (
          <ImagePreview image={image} err={err} />
        )}
      </div>
    </main>
  );
};

export default GeneratePage;
