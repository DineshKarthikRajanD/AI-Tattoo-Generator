import React, { useState } from "react";
import { Send } from "lucide-react";

const IdeaForm = ({ onGenerate }) => {
  const [val, setVal] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const idea = val.trim();
    if (!idea) return;
    onGenerate(idea);
  };

  return (
    <form className="flex flex-col md:flex-row gap-3" onSubmit={submit}>
      <input
        type="text"
        onChange={(e) => setVal(e.target.value)}
        placeholder="Minimalist phoenix with geometric wings"
        className="flex-1 px-4 py-3 border rounded-xl outline-none"
      />
      <button
        type="submit"
        className="inline-flex items-center gap-2 justify-center bg-indigo-600 hover:bg-indigo-700 rounded-xl px-5 py-3 font-semibold shadow-sm text-white"
      >
        <Send className="w-4 h-4" />
        Generate
      </button>
    </form>
  );
};

export default IdeaForm;
