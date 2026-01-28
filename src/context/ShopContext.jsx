import { createContext, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext();

const ShopProvider = ({children}) => {

    const delFee = 10;
    const [search,setSearch] = useState('');
    const [showSearch,setShowSearch] = useState(false);
    const [cartItems,setCartItmes] = useState({});
    const navigate = useNavigate();

    const addToCart = (itemId,size) => {

        if (!size) {
            toast.error('Select Product Size..');
            return;
        }

        let cartData = structuredClone(cartItems);
        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }else{
                cartData[itemId][size] = 1;
            }
        }else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItmes(cartData)
    }

    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                try{
                    if (cartItems[items][item] > 0) {
                        totalCount += cartItems[items][item];
                    }
                }catch(error){
                    console.log(error);
                }
            }
        }
        return totalCount
    }

    const deleteItemCart = (itemId,size,quantity) => {
        let cartData = structuredClone(cartItems)
        cartData[itemId][size] = quantity;
        setCartItmes(cartData) 
    }

    const getTotalCart = () => {
        let totalCart = 0;
        for (const itmes in cartItems) {
            let proInfo = products.find((product) => product._id === itmes);
            for (const item in cartItems[itmes]) {
                try {
                    if (cartItems[itmes][item] > 0) {
                        totalCart +=  proInfo.price  * cartItems[itmes][item] 
                    }
                } catch (error) {
                 console.log(error);
                    
                }
            }
        }
        return totalCart
    }

    const shopValue = {
        products,delFee,search,setSearch,showSearch,setShowSearch,cartItems,addToCart,getCartCount,deleteItemCart,getTotalCart,navigate
    }

    return <ShopContext.Provider value={shopValue} >
        {children}
    </ShopContext.Provider>
}

export default ShopProvider