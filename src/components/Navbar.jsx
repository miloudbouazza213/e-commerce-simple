import { Link } from "react-router";
import { useState, useEffect, useRef, useContext } from "react";
import { getCategories } from "../services/api";
import { UserContext } from "../context/UserContext";
import User from "./User";
import { CartContext } from "../context/CartContext";

function Navbar() {

  //utilisateur
  const [openUser, setOpenUser] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const { user, logout } = useContext(UserContext);
  const loginRef = useRef(null);
  const profileRef = useRef(null);

  //panier
    const { cart } = useContext(CartContext);

  //fermer les menus si on clique en dehors
  useEffect(() => {
    function handleClickOutside(event) {
      // clique en dehors du menu connexion
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setOpenUser(false);
      }
      // clique en dehors du dropdown profil
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setOpenUser, setOpenProfile]);

  //pour menu categorie mobile 
  const [open, setOpen] = useState(false);

  //recuperer tt les categories depuis l'API
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);


  //recuperer tt les produits depuis l'API
  useEffect(() => {
    async function fetchData() {
      const data = await getCategories();
      setCategories(data);
      setLoading(false);
    }

    fetchData();
  }, []);

  return (
    <div >

      <div className="flex justify-between items-center p-4 bg-black text-white">
        <Link to="/" className="text-2xl">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
          </svg>

        </Link>

        <nav className="basis-1/2 flex gap-4 justify-start items-center mx-4">

          <Link to="/">Accueil</Link>
          <Link to="/produits">Produits</Link>
        </nav>

        <div className="justify-end flex gap-2">

          {user ? (
            //dropdown profil utilisateur inspiré de
            //https://www.material-tailwind.com/docs/html/menu
            <div ref={profileRef} className="relative">
              <div className="flex items-center cursor-pointer gap-2" onClick={() => setOpenProfile(!openProfile)}>
                {user.name}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>

              </div>

              {openProfile && (
                <ul className="absolute right-0 z-10 min-w-[180px] mt-2 bg-white border border-slate-200 rounded-lg shadow-lg p-1.5">
                  <Link to="/compte" className="px-3 py-2 hover:bg-slate-100 rounded cursor-pointer text-black flex justify-center gap-2">
                    Compte
                  </Link>
                  <Link to="/commandes" className="px-3 py-2 hover:bg-slate-100 rounded cursor-pointer text-black flex justify-center gap-2">
                    Commandes
                  </Link>
                  <hr className="my-2 border-slate-300" />
                  <li className="px-3 py-2 bg-red-500 hover:bg-red-600 rounded cursor-pointer text-white flex justify-center gap-2"
                    onClick={() => { console.log("Déconnexion"); logout(); setOpenProfile(false); }}>
                    Déconnexion
                  </li>
                </ul>
              )}
            </div>
          ) : (
            <button ref={loginRef}
              onClick={() => setOpenUser(!openUser)}
              className="flex items-center cursor-pointer gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
              Connexion
            </button>)}

                      <Link to="/panier">
          {cart.length > 0 && (
            <span className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </span>
          )}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
          </svg>

          </Link>

        </div>
      </div>


      {/* categories */}
      <div className="bg-white shadow-md p-4 group md:h-15 md:hover:h-50
transition-all duration-300 overflow-hidden">

        {/* bouton uniquement mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-full flex items-center justify-between px-4"
        >
          Catégories
          <span className={`transition-transform ${open ? "rotate-180" : ""}`}>
            ▼
          </span>
        </button>

        <ul
          className={`
      group gap-4 text-center
      md:flex md:justify-center md:items-center
      transition-all duration-300
      ${open ? "flex flex-col mt-2" : "hidden md:flex"}
    `}
        >
          {categories.map((category) => (
            <li key={category.id} className="hover:font-medium group/li">

              <Link
                to={`/produits?categoryId=${category.id}`}
                onClick={() => setOpen(false)}
                className="flex flex-col items-center"
              >
                {category.name}

                {/* image uniquement desktop */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="hidden md:block w-32 h-32 rounded-md m-2
            opacity-0 group-hover:opacity-100 group-hover/li:scale-105 transition-all duration-300"
                />
              </Link>

            </li>
          ))}
        </ul>

      </div>

      {/* modal utilisateur */}
      {openUser && (
        <div
          onClick={() => setOpenUser(false)}
          className="fixed inset-0 bg-transparent backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50"
        >
          <div onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()}>
            <User onClose={() => setOpenUser(false)} />
          </div>
        </div>
      )}
    </div>

  );
}

export default Navbar;