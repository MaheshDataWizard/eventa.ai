import assets from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const PhotoCard = ({ photo, onClick }) => {
  const { cartItem, setCartItem } = useAppContext();
  console.log("Photo card: ",{...photo})
  const cart = structuredClone(cartItem);
  const isAdded = cart.some((item) => item.id === photo.id);

  const handleAddToCart = () => {
    if (!isAdded) {
      setCartItem([...cartItem, photo]); // ✅ Use cartItem (live state)
    }
  };

  // ✅ FIX 1: Only remove when isAdded=true, proper filter by ID
  const handleRemoveFromCart = () => {
    if (isAdded) {
      setCartItem(cartItem.filter((item) => item.id !== photo.id));
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />

      {/* ✅ SINGLE BUTTON - Dynamic icon/logic */}
      <button
        onClick={isAdded ? handleRemoveFromCart : handleAddToCart}  // ✅ Correct handler
        disabled={false}  // ✅ Never disabled - always clickable
        className={`absolute top-3 right-3 bg-white/90 dark:bg-black/70 backdrop-blur-sm 
                    p-2 rounded-full shadow-lg hover:shadow-xl 
                    hover:scale-110 active:scale-95 transition-all duration-200 
                    ${isAdded 
                      ? 'bg-green-500/90 hover:bg-green-600/90 border-2 border-green-400' 
                      : 'hover:bg-primary/80'
                    }`}
        title={isAdded ? "Remove from cart" : "Add to cart"}
      >
        <img
          src={isAdded ? assets.remove_icon : assets.add_icon}  // ✅ Dynamic icon
          className={`w-5 h-5 transition-transform 
                      ${isAdded ? 'rotate-180 scale-110' : 'rotate-90'}`}
          alt={isAdded ? "remove" : "add"}
        />
      </button>

      {/* ✅ FIX 2: Tailwind linear syntax */}
      <div className="p-3 text-center text-sm font-medium bg-linear-to-t from-black/40 to-transparent text-white truncate">
        {photo.title}
      </div>
    </div>
  );
};

export default PhotoCard;
