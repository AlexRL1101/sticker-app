import { useState } from "react"
import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"

import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query.action"
import type { Gif } from "./gifs/interfaces/gif.interface"

export const GifsApp = () => {

    const [gifs, setGifs] = useState<Gif[]>([])
    const [previousTerms, setPreviousTerms] = useState<string[]>([]);

    const handlerTemrClicked = (term: string) => {
        console.log({ term });
    }

    const handlerSearch = async (query: string = '') => {
        query = query.trim().toLocaleLowerCase();

        if (query.length === 0) return;

        if (previousTerms.includes(query)) return;

        setPreviousTerms([query, ...previousTerms].slice(0, 8));

        const gifs = await getGifsByQuery(query);

        setGifs(gifs);
    }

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
