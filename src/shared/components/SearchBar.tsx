import { useEffect, useState } from "react";

interface Props {
    placeholder?: string;
    onQuery: (query: string) => void;
}

export const SearchBar = ({ placeholder = "Buscar gifs...", onQuery }: Props) => {

    const [query, setQuery] = useState('');

    useEffect(() => {

        const timeoutId = setTimeout(() => {
            onQuery(query);
        }, 700);

        return () => {
            clearTimeout(timeoutId);
        };
    }, [query, onQuery]);

    const handlerSearch = () => {
        onQuery(query);
        setQuery('');
    }

    const handlerKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            onQuery(query);
            setQuery('');
        }
    }

    return (
        <>
            {/* Search Container */}
            <div className="search-container content-center">
                <input
                    type="text"
                    placeholder={placeholder}
                    className="search-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handlerKeyDown}
                />
                <button onClick={handlerSearch}>Buscar</button>
            </div>
        </>
    )
}
