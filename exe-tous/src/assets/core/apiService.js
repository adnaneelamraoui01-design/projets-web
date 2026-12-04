import {BASE_URL,API_KEY} from "./constants"

// AJOUT : page = 1 est un paramètre avec valeur par défaut, ton ancien appel getPopularMovies() marche toujours
export async function getPopularMovies(page = 1){
    // AJOUT : &page=${page} dans l'URL
    const response =await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR&page=${page}`);

//check la demande 
if(!response.ok){
    //lance rreur
    throw new Error("Erreur de chargemnt de film ");
}
const data=await response.json();

return data.results.map((json)=>({
    id:json.id,
    title:json.title,
    posterPath:json.poster_path||"",//ila kano khawyin 3mrhioum bl khwa
    overview:json.overview||"",
}));
}