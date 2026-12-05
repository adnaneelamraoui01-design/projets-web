import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
export default function TodoList() {
    const navigate=useNavigate();

    const [taches,setTaches]=useState([]);
    const [nvTache,setNvTache]=useState("");

    //ajouter une tache a la lsite
    const handleAjouter=(e)=>{
        e.preventDefault();
        if(nvTache.trim()==="") return;//empreche d ajouter une tache vide
        setTaches([...taches,nvTache]);//
        setNvTache("");//vide le champs txt apres ajout
    };
    //supprime la tache selectionne
    const handleSupprimer = (indexASupprimer) => {
    setTaches(taches.filter((_, index) => index !== indexASupprimer));
    };

    //dedconnexion
    const handleDeconnexion=()=>{
        localStorage.removeItem("isAuthenticated");
        navigate("/");
    };
    return(
        <div className="max-w-2xl mx-auto mt-10 px-4">
            <h1 className="text-3xl font-bold text-center text-base-content mb-5">To DO List Adnane</h1>
            
            {/*Formulairer d ajout */}
            <form onSubmit={handleAjouter} className="mb-6">
                <input
                type="text"
                placeholder="Nouvelle Tache"
                value={nvTache}
                onChange={(e)=>setNvTache(e.target.value)}
                className="w-full border border-base-300 bg-base-100 text-base-content px-3 py-2 focus:outline-none focus:border-primary mb-3"
                />
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 text-center">
                    Ajouter
                </button>
            </form>
            {/*Liste des taches */}
            {taches.length>0&&(
                <ul className="divide-y divide-base-300 border-b border-base-300">
                   {taches.map((tache,index)=>(
                         <li key={index} className="flex items-center justify-between py-3 px-2">
                           <span className="text-base-content/80">{tache}</span>
                           <button
                        onClick={()=> handleSupprimer(index)}
                        className="bg-rose-600 hover:bg-rose-700 text-white text-sm px-4 py-1.5 rounded-sm"
                           >
                            Supprimer
                            </button> 
                    </li>
                   ))}
                  
                </ul>
            )}
            {/*Deconnexion */}
            <div className="flex justify-center py-8">
                    <button
                    onClick={handleDeconnexion}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-1.5"
                    >
                     Deconnexion
                    </button>
            </div>
            {/*boutton vers film */}
            <div className="flex justify-center gap-3 mb-5">
    <button
        onClick={() => navigate("/films")}
        className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-1.5"
    >
        Films
    </button>

</div>
 <Footer/>
        </div>
        
        
    );
}