import { CustomHeader } from "./components/CustomHeader";
import SearchBar from "./components/SearchBar";
import GifList from "./gifs/GifList";
import useGifs from "./gifs/hooks/useGifs";
import PreviousSearches from "./gifs/PreviousSearches";

export const GifsApp = () => {
 const {handleSearch, previousTerms, handleTermClicked, gifs} = useGifs()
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
