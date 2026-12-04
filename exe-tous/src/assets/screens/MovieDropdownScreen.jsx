import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPopularMovies } from "../core/apiService";
import { IMAGE_URL } from "../core/constants";

function MovieDropdownScreen() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);                       // AJOUT : page courante
  const [isLoadingMore, setIsLoadingMore] = useState(false); // AJOUT : true pendant le chargement de la page suivante
  const [hasMore, setHasMore] = useState(true);              // AJOUT : false quand il n'y a plus de films

  useEffect(() => {
    async function load() {
      try {
        const data = await getPopularMovies(); // ojn attend la reponse 
        setMovies(data); // maj
        if (data.length > 0) { // si un film au moins est retourne selectionne le premier par defauitt
          setSelectedId(data[0].id);
        }
      } catch (e) {
        // affiche l erreur cnx ..
        console.error("Erreur", e);
        setError("Impossible de loader la lioste des films");
      } finally { // s execute dans tous les cas si ca mùarche ou ca marche pas
        setIsLoading(false);
      }
    }
    load();
  }, []);

  // AJOUT : charge la page suivante et l'ajoute à la liste existante
  // (selectedId ne change pas, le film choisi reste affiché)
  async function loadMoreMovies() {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    try {
      const data = await getPopularMovies(page + 1);
      setPage((p) => p + 1);
      // on ignore les films déjà présents pour éviter les doublons de key
      setMovies((prev) => {
        const existingIds = new Set(prev.map((m) => m.id));
        return [...prev, ...data.filter((m) => !existingIds.has(m.id))];
      });
      setHasMore(data.length > 0); // si la page est vide, il n'y a plus de films
    } catch (e) {
      console.error("Erreur pagination :", e);
    } finally {
      setIsLoadingMore(false);
    }
  }

  // wen cours de chargment 
  if (isLoading) {
    return <p className="text-center mt-10 text-base-content/70">Chargment .....</p>;
  }

  // ila kan xi probleme
  if (error) {
    return <p className="text-center mt-10 text-error">{error}</p>;
  }

  // on cherche le film
  const selectedMovie = movies.find((m) => m.id === selectedId);

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4 pb-10">
      {/* barre supp*/}
      <div className="flex items-center justify-between bg-blue-600 text-white px-6 py-4 rounded-lg shadow mb-6">
        <h1 className="text-2xl font-bold">Adnane APP</h1>
        <button
          onClick={() => navigate("/todos")}
          className="bg-white text-blue-600 hover:bg-gray-100 text-sm font-medium px-3 py-1.5 rounded"
        >
          Retour To-Do
        </button>
      </div>

      {/*la liste deroulant de film
      déclenchée quand l'utilisateur choisit une autre option
       */}
      <div className="mb-6">
        <select
          className="w-full border border-base-300 rounded-lg px-4 py-2.5 bg-base-100 text-base-content shadow-sm focus:outline-none focus:border-primary"
          value={selectedId ?? ""}
          onChange={(event) => {
            // AJOUT : l'item "Charger plus" a été choisi
            if (event.target.value === "more") {
              loadMoreMovies();
              return; // on ne change pas selectedId : le select revient sur le film actuel
            }
            setSelectedId(Number(event.target.value));
          }}
        >
          {movies.map((movie) => (
            <option key={movie.id} value={movie.id}>
              {movie.title}
            </option>
          ))}
          {/* AJOUT : dernier item du menu, déclenche le chargement de la page suivante */}
          {hasMore && (
            <option value="more">
              {isLoadingMore ? "Chargement..." : "Charger plus..."}
            </option>
          )}
        </select>
      </div>

      {/*affichage avec conditionnment si ca existe ou non*/}
      {selectedMovie && (
        <div className="flex flex-col md:flex-row bg-base-100 border border-base-300 rounded-lg shadow-md overflow-hidden">
          {selectedMovie.posterPath ? (
            <img
              className="w-full md:w-64 h-96 object-cover"
              src={`${IMAGE_URL}${selectedMovie.posterPath}`}
              alt={selectedMovie.title}
            />
          ) : (
            <div className="w-full md:w-64 h-96 bg-base-300 flex items-center justify-center text-5xl">
              🎬
            </div>
          )}

          {/* Zone d'informations : titre et résumé */}
          <div className="p-6 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-base-content mb-3">
              {selectedMovie.title}
            </h2>
            {/* les vedrification ainsi wxax makayn descriptif wxal xi l3ba*/}
            <p className="text-base-content/70 leading-relaxed">
              {selectedMovie.overview || "Aucun résumé disponible en français."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDropdownScreen;