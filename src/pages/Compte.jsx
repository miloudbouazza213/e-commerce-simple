import { useContext } from "react";
import { redirect } from "react-router";
import { UserContext } from "../context/UserContext";

function Compte() {
  const { user, logout } = useContext(UserContext);

  //retourner à l'accueil si l'utilisateur n'est pas connecté
  if (!user) {
    redirect("/");
  }

  return (
    user && (
      <div className="flex flex-col min-h-screen items-center p-4">
        <div className="rounded-lg  w-[80%] md:w-[60%] p-6">
          <h1 className="text-2xl text-center font-bold mb-4">Compte</h1>
          <hr className="mb-6 border-slate-300" />
          <h2 className="text-xl font-semibold mb-2">Informations du compte</h2>
          <p><strong>Nom :</strong> {user.name}</p>
          <p><strong>Email :</strong> {user.email}</p>

          <hr className="my-6 border-slate-300" />
          <div className="flex justify-center">
            <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded">
              Déconnexion
            </button>
          </div>
        </div>
      </div>
    )
  );
}
export default Compte;