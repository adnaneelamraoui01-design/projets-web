import { IMAGE_URL} from "../core/constants"

function MovieCard({movie}){
    return(
        <div className="card">
             {/*ila kan lfilm bla rswira n affichew secours HHH */}
             {movie.postPath?(
                <img className="card-img" src="={`${IMAGE_URL}${movie.posterPath}`}"/>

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