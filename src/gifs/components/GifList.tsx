import type { FC } from "react";
import type { Gif } from "../interfaces/gif.interface";

interface Props {
    gifs: Gif[];
}

export const GifList: FC<Props> = ({ gifs }) => {
    return (
        <>
            {/* Gif Grid  */}
            <div className="gifs-container content-center">
                {
                    gifs.map(gif => (
                        <div key={gif.id} className="gif-card">
                            <img src={gif.url} alt={gif.title} className="gif-image" />
                            <h3 className="gif-title">{gif.title}</h3>
                            <p>{gif.width} x {gif.height} (1.5 MB)</p>
                        </div>
                    ))
                }
            </div>
        </>
    )
}
