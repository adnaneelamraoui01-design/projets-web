import { IMAGE_URL} from "../core/constants"

function MovieCard({movie}){
    return(
        <div className="card bg-base-100 text-base-content shadow">
             {/*ila kan lfilm bla rswira n affichew secours HHH */}
             {movie.posterPath?(
                <img className="card-img" src={`${IMAGE_URL}${movie.posterPath}`} alt={movie.title}/>

             ):(
                <div className="card-img placeholder">🎬</div>
             )}
             <p className="card-title">
                    {movie.title}
             </p>
        </div>
    );
}
export default MovieCard;