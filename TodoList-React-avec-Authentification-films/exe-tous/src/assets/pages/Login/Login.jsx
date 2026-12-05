import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [erreur, setErreur] =useState("");
    const navigate = useNavigate();

    const handleSubmit =(e)=>{
        e.preventDefault();
        if (email.trim() !== "" && password.trim() !== "") {
      // Sauvegarde 
      localStorage.setItem("isAuthenticated", "true");
      // Redirection vers To-Do List
      navigate("/todos");
    }else{
        //maxakill
        setErreur("Veuillez remplir les chamsp correctemnt");
    }
    };
    return (
        //la grande dfentre li haza zkopulxi
        <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
            {/*la fenetre sghira li fioha les info */} 
            <div className="max-w-md w-full bg-base-100 text-base-content p-8 border border-base-300 rounded shadow-sm">
                <h1 className="font-bold text-center text-base-content mb-6">Connexion</h1>
                    {erreur &&(
                        <p className="text-error text-sm text-center mb-4">{erreur}</p>
                    )}
                    <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    >
                        <div>
                            <label className="block text-sm font-medium text-base-content">
                                Email
                            </label>
                            <input
                            type="email"
                            placeholder="metter votre mail ici"
                            value={email}
                            onChange={(e)=> setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-base-300 bg-base-100 text-base-content rounded focus:outline-none focus:border-primary"
                            /> 
                        </div>
                        {/*mdp */}
                        <div>
                            <label className="block text-sm font-medium text-base-content">
                                Password
                            </label>
                            <input
                            type="password"
                            value={password}
                            placeholder="....."
                            onChange={(e)=> setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-base-300 bg-base-100 text-base-content rounded focus:outline-none focus:border-primary"
                            />
                        </div>
                        <button
                        type="submit"
                        className="w-full px-3 py-2 border border-base-300 bg-base-100 text-base-content hover:bg-base-200 rounded focus:outline-none focus:border-primary">
                            Se Connecter
                        </button>

                    </form>
            </div>

        </div>
    );

}