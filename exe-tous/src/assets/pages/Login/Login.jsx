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
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            {/*la fenetre sghira li fioha les info */} 
            <div className="max-w-md w-full bg-white p-8 border border-gray-200 rounded shadow-sm">
                <h1 className="font-bold text-center text-gray-900 mb-6">Connexion</h1>
                    {erreur &&(
                        <p className="text-red-600 text-sm text-center mb-4">{erreur}</p>
                    )}
                    <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    >
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                            type="email"
                            placeholder="metter votre mail ici"
                            value={email}
                            onChange={(e)=> setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                            /> 
                        </div>
                        {/*mdp */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <input
                            type="password"
                            value={password}
                            placeholder="....."
                            onChange={(e)=> setPassword(e.target.value)}
                            />
                        </div>
                        <button
                        type="submit"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500">
                            Se Connecter
                        </button>

                    </form>
            </div>

        </div>
    );

}