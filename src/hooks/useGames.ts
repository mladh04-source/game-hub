import { useState, useEffect } from "react";
import apiClient from "../services/api-client";


interface fetchGamesResponse {
  count: number;
  results: Game[];
}

export interface Platform {
    id: number; 
    name: string;
    slug: string;
} 

export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: {platform: Platform}[];
  metacritic: number;
}

const useGames = () => {
   const [games, setGames] = useState<Game[]>([]);
   const [error, setError] = useState("");
    const [isLoading, setLoading] = useState(false);
 
   useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    apiClient
       .get<fetchGamesResponse>("/games", { signal: controller.signal })
       .then((response) => {
         setGames(response.data.results);
          setLoading(false);
       })
       .catch((error) => {{ if (error instanceof Error) return;
        setError(error.message);
        setLoading(false);}

    return () => controller.abort();     
       });
   }, []);
   return { games, error, isLoading};
}

export default useGames;