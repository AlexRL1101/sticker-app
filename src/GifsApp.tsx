import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"

import { useGifs } from "./gifs/hooks/useGifs"

export const GifsApp = () => {

    const { gifs, previousTerms, handlerSearch, handlerTemrClicked } = useGifs();

    return (
        <>
            {/* Header */}
            <CustomHeader title="Buscador de Gifs" description="Descubre y comparte los mejores gifs del internet" />

            {/* Search Container */}
            <SearchBar placeholder="Buscar" onQuery={handlerSearch} />

            {/* Previous Searches */}
            <PreviousSearches searches={previousTerms} onLabelClicked={handlerTemrClicked} />

            {/* Gif Grid  */}
            <GifList gifs={gifs} />
        </>
    )
}
