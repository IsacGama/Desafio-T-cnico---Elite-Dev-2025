import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  return (
    <div className="flex items-center gap-2 justify-center mt-4">
      <input
        type="text"
        placeholder="Buscar filme..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border border-gray-300 rounded-lg p-2 w-72"
      />
      <button
        onClick={() => onSearch(query)}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2"
      >
        Buscar
      </button>
    </div>
  );
}
