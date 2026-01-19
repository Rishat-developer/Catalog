import React, { useEffect } from 'react'
import { getProducts } from '../../redux/productReducer'
import { useDispatch, useSelector } from 'react-redux'

function Catalog() {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.product.products);

    useEffect(() => {
        dispatch(getProducts());
    }, []);

    console.log(products);

    return (
        <div className='container'>
            <h2>Products</h2>
            <div className='row g-4'>
                {
                    products.length > 0 ? products.map(item => <div key={item.id} className='col-3'>
                        <div className='card'>
                            <img src={item.thumbnail} className='card-img-top' alt="" />
                            <div className='card-body'>
                                <h5>{item.title}</h5>
                                <p className='card-text' style={{ height: "55px", overflow: "hidden" }}>{item.description}</p>
                                <a href="#" className='btn btn-success'>Add To Cart</a>
                            </div>
                        </div>
                    </div>) : ""
                }
            </div>
        </div >
    )

}

export default Catalog