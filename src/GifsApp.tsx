import { useState } from "react";
import { CustomHeader } from "./components/CustomHeader";
import SearchBar from "./components/SearchBar";
import GifList from "./gifs/GifList";
import PreviousSearches from "./gifs/PreviousSearches";
import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query.actions";
import type { Gif } from "./gifs/gif.interface";

export const GifsApp = () => {

  const [gifs, setGifs] = useState<Gif[]>([])
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const handleTermClicked = (term: string) => {
    console.log({ term });
  };
  const handleSearch = async (query: string = "") => {
    query = query.trim().toLowerCase();
    if (query.length === 0) return;
    if (previousTerms.includes(query)) return;
    setPreviousTerms([query, ...previousTerms].splice(0, 7));

    const gifs = await getGifsByQuery(query);
    setGifs(gifs);
  };
  return (
    <>
      <CustomHeader
        title="Buscador de Gifs"
        description="Descubre y comparte el gif perfecto"
      />
      <SearchBar
        textButton="Buscar"
        placeholder="Buscar Gifs"
        onQuery={handleSearch}
      />
      <PreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />
      <GifList gifs={gifs} />
    </>
  );
};
