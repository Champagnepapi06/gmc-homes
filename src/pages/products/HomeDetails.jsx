import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import homes from '../../mockdata/homes'
import CustomBtn from "../../components/CustomBtn"
import { useDispatch } from "react-redux"
import { addToCart } from "../../redux/reducers/cartSlice"

const HomeDetails = () => {
    const dispatch = useDispatch();
    const { id } = useParams()
    const [homeObj, setHomeObj] = useState(null);

    // handle find home by id
    const findHomeById = () => {
        // find home by id from homes array
        const home = homes.find((h) => h.id === parseInt(id));
        // update state
        if(home) {
            setHomeObj(home);
        } else {
            setHomeObj(null);
        }
    }
    useEffect(() => {
        findHomeById();
    }, []);

  return (
    <div className="container mt-5" >
        <Link to="/products" className="btn btn-secondary mb-3" >Back to Products</Link>
        <h1 className=' text-primary'>{homeObj?.title}</h1>
        <div>
            <img className="img-fluid" src={homeObj?.image} alt={homeObj?.title} />
        </div>
        <div>
            <div className="d-flex justify-content-between align-items-center" >
                <h3 className="text-success" >Price: {homeObj?.price}</h3>

                <CustomBtn bgColor="green" btnFunc={() => dispatch(addToCart(homeObj))} >Add to Cart</CustomBtn>

            </div>
            <p>{homeObj?.description}</p>
        </div>
    </div>
  )
}

export default HomeDetails