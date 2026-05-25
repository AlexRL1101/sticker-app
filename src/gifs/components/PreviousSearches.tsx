import type { FC } from "react";

interface Props {
    searches: string[];
    onLabelClicked: (term: string) => void;
}

export const PreviousSearches: FC<Props> = ({ searches, onLabelClicked }) => {
    return (
        <>
            {/* Previous Searches */}
            <div className="previous-searches content-center">
                <h2>Búsquedas anteriores</h2>
                <ul className="previous-searches-list">
                    {searches.map((search) => (
                        <li key={search} onClick={() => onLabelClicked(search)}>
                            {search}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}
