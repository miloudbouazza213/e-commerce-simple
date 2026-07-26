import { Link } from "react-router";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CarteProduit({ produit }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="flex flex-col justify-between border border-gray-500/20 rounded-md bg-white w-full h-full md:m-2
    hover:scale-105 transition 
    ">
      <Link to={`/produits/${produit.id}`} className="block flex-1">
      {/* image */}
      <div className="flex items-center justify-center ">
        <img
          className=" object-contain  rounded-t-md"
          src={produit.images}
          alt={produit.title}
        />
      </div>


      <div className=" text-black text-sm p-2">
        <p className="text-gray-700 font-medium text-lg truncate w-full">{produit.title}</p>
        <p>{produit.category.name}</p>
      </div>
      </Link>

      <div className="flex justify-between items-center p-2">
        <p className="md:text-xl text-base font-medium text-indigo-500">
          ${produit.price}
        </p>
        <div className="text-indigo-500">
          <button className="cursor-pointer p-1 md:p-2 flex items-center justify-center gap-1 bg-indigo-100 border border-indigo-300 rounded text-indigo-600 font-medium" onClick={() => addToCart(produit)} >
            Ajouter
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

        </div>
      </div>
    </div>


  );
}

export default CarteProduit;