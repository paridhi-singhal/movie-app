import { createContext, useContext, useState } from "react";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  const addToFavourites = (movie) => {
    setFavourites((prev) => {
      if (prev.some((fav) => fav.id === movie.id)) {
        return prev;
      }
      return [...prev, movie];
    });
  };

  const removeFromFavourites = (id) => {
    setFavourites((prev) => prev.filter((movie) => movie.id !== id));
  };

  const isFavourite = (id) => {
    return favourites.some((movie) => movie.id === id);
  };

  return (
    <MovieContext.Provider
      value={{ favourites, addToFavourites, removeFromFavourites, isFavourite }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => useContext(MovieContext);
