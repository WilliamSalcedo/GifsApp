import { useEffect, useState, type KeyboardEvent } from "react";

interface Props {
  textButton: string;
  placeholder?: string;
  onQuery: (query: string) => void;
}

function SearchBar({ textButton, placeholder = "Buscar", onQuery }: Props) {
  const [query, setQuery] = useState("");
  const handleSearch = () => {
    onQuery(query);
    setQuery("");
  };

  useEffect(() => {
    const timeOutId = setTimeout(() => {
      onQuery(query);
    }, 700);
    return () => {
      clearTimeout(timeOutId);
    };
  }, [query, onQuery]);

  const handleEnterSearch = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };
  return (
    <div>
      <div className="search-container">
        <input
          type="text"
          name=""
          id=""
          placeholder={placeholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleEnterSearch}
        />
        <button onClick={handleSearch}> {textButton} </button>
      </div>
    </div>
  );
}

export default SearchBar;
