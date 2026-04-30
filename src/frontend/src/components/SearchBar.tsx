import { Loader2, Search, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
  defaultValue?: string;
}

const SUGGESTIONS = [
  "iPhone 15 128GB",
  "Samsung Galaxy S24",
  "Sony WH-1000XM5",
  "MacBook Air M3",
];

export default function SearchBar({
  onSearch,
  isLoading = false,
  defaultValue = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  const handleSuggestion = (s: string) => {
    setQuery(s);
    onSearch(s);
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-2xl">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 shadow-lg w-full focus-within:border-accent/50 transition-smooth"
        data-ocid="search.form"
      >
        <Search
          className="h-5 w-5 text-muted-foreground flex-shrink-0"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Search product name (e.g. "iPhone 15 128GB") or paste a product URL…'
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none min-w-0"
          aria-label="Product search"
          data-ocid="search.input"
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="flex-shrink-0 flex items-center gap-2 px-4 py-1.5 bg-accent text-accent-foreground text-sm font-semibold rounded-lg hover:bg-accent/80 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
          data-ocid="search.submit_button"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Analyzing…
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              Analyze
            </>
          )}
        </button>
      </form>

      {/* Suggestions */}
      <div className="flex flex-wrap justify-center gap-2">
        {SUGGESTIONS.map((s) => (
          <motion.button
            key={s}
            type="button"
            onClick={() => handleSuggestion(s)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-3 py-1 bg-muted/30 hover:bg-muted/60 rounded-full border border-border text-xs text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid={`search.suggestion_${s.replace(/\s+/g, "_").toLowerCase()}`}
          >
            {s}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
