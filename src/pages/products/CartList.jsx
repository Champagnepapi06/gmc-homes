import { useSelector, useDispatch } from "react-redux"
import CustomBtn from "../../components/CustomBtn";
import { removeFromCart } from "../../redux/reducers/cartSlice";

const CartList = () => {
    const cartItems = useSelector((state) => state.cart.items);
    const theme = useSelector((state) => state.theme.mode);
    const dispatch = useDispatch();

  return (
    <div className={theme === 'light' ? 'lightStyle' : 'darkStyle'}>
        <h1 className='text-primary'>Cart List </h1>

        <div>
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <ul className="list-group">
                    {cartItems.map((item, index) => (
                        <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                            <div>
                                <img style={{width: '100px'}} className="img-fluid" src={item.image} alt={item.title} />
                                <h3>{item.title}</h3>
                                <p>Price: {item.price}</p>
                                <CustomBtn btnFunc={() => dispatch(removeFromCart(item.id))} bgColor="red">Remove</CustomBtn>
                                
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </div>
  )
}

export default CartList