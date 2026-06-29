import { useState, useContext } from "react"
import { loginUser, createrUser, getuserProfile } from "../services/api"
import { UserContext } from "../context/UserContext"


//composant pour le formulaire de connexion et d'inscription
//recuperé sur https://prebuiltui.com/components/login-form
function User({ onClose }) {
    //etat pour savoir si on est en mode connexion ou inscription
    const [state, setState] = useState("login")

    //etat pour stocker les données du formulaire
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    })
    //etat pour stocker les erreurs de connexion
    const [error, setError] = useState("");

    //récupérer les fonctions du context
    const { login } = useContext(UserContext);

    //fonction pour gérer le formulaire
    const handleSubmit = (e) => {
        e.preventDefault()
        setError("");

        //connexion
        if (state === "login") {
            loginUser(formData.email, formData.password)
                .then(data => {
                    // Gérer la réponse de l'API
                    console.log(data);
                    if (data.statusCode === 401) {
                        // mot de passe ou email incorrect
                        setError("Email ou mot de passe incorrect");
                    } else if (data.access_token) {
                        // Utilisateur connecté recuperer le profil de l'utilisateur
                        getuserProfile(data.access_token)
                            .then(profile => {
                                // recuperer seulement les informations necessaires pour le context sans le mot de passe
                                let userData = { 
                                  access_token: data.access_token,
                                  id: profile.id, 
                                  name: profile.name, 
                                  email: profile.email 
                                };
                                login(userData);
                                onClose();
                            });
                    }
                });
        }

        //inscription
        else {
            createrUser(formData.name, formData.email, formData.password)
                .then(data => {
                    // Gérer la réponse de l'API
                    console.log(data);
                    if(data.id) {
                        //utilisateur créé 
                        // connecter l'utilisateur après l'inscription
                        loginUser(formData.email, formData.password)
                            .then(loginData => {
                                if (loginData.access_token) {
                                    getuserProfile(loginData.access_token)
                                        .then(profile => {
                                            // recuperer seulement les informations necessaires pour le context sans le mot de passe
                                            let userData = {
                                              access_token: loginData.access_token,
                                              id: profile.id,
                                              name: profile.name,
                                              email: profile.email
                                            };
                                            login(userData);
                                            onClose();
                                        });
                                }
                            });
                    }
                });
        }

    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full text-center bg-white rounded-2xl px-8  border border-gray-300">

            <div className="flex justify-end mt-4">
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600" type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <line x1="18" y1="6" x2="6" y2="18" /> <line x1="6" y1="6" x2="18" y2="18" /> </svg>
                </button>
            </div>
            <h1 className=" text-3xl mt-10 font-medium">
                {state === "login" ? "Connexion" : "Créer un compte"}
            </h1>


            {state !== "login" && (
                <div className="flex items-center mt-6 w-full  border border-gray-700 h-12 rounded-full overflow-hidden pl-6 gap-2 ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" /> </svg>
                    <input type="text" name="name" placeholder="Nom" className="w-full bg-transparent  placeholder-gray-400 border-none outline-none " value={formData.name} onChange={handleChange} required />
                </div>
            )}

            <div className="flex items-center w-full mt-4  border border-gray-700 h-12 rounded-full overflow-hidden pl-6 gap-2 ">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" /> </svg>
                <input type="email" name="email" placeholder="Email" className="w-full bg-transparent placeholder-gray-400 border-none outline-none " value={formData.email} onChange={handleChange} required />
            </div>

            <div className=" flex items-center mt-4 w-full border border-gray-700 h-12 rounded-full overflow-hidden pl-6 gap-2 ">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" /> </svg>
                <input type="password" name="password" placeholder="Mot de passe" className="w-full bg-transparent placeholder-gray-400 border-none outline-none" value={formData.password} onChange={handleChange} required />
            </div>

            {/* MESSAGE ERREUR */}
            {error && state === "login" && (
                <p className="text-red-500 text-sm">
                    {error}
                </p>
            )}


            <div className="mt-4 text-left">
                <button className="text-sm text-indigo-400 hover:underline">
                    Mot de passe oublié?
                </button>
            </div>

            <button type="submit" className="mt-2 w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-500 transition " >
                {state === "login" ? "Connexion" : "Inscription"}
            </button>

            <p onClick={() => setState(prev => prev === "login" ? "register" : "login")} className="text-gray-400 text-sm mt-3 mb-11 cursor-pointer" >
                {state === "login" ? "Pas de compte?" : "Vous avez déjà un compte?"}
                <span className="text-indigo-400 hover:underline ml-1">cliquez ici</span>
            </p>
        </form>
    )
}
export default User