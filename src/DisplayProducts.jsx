import React from 'react'

export default function DisplayProducts(props) {
    let products = props.productsValue

  return (
    <div class="container mt-3">
        <div class="row">
            {
                products==null?"loading....":
                products.map((product)=>{
                    return <div class="col-3 mb-4 -2">

                        <div class="card mb-3" style={{width : "18rem"}}>
                            <img src={product.image} class="card-img-top ms-auto me-auto" style={{height:"300px", width:"250px"}}/>
                            <div class="card-body">
                                <h5 class="card-title">{product.title.slice(0,20)}</h5>
                                <p class="card-text">{product.description.slice(0,120)}</p>
                                <div class="d-flex justify-content-between">
                                    <a href="#" class="btn btn-success">Add To Cart</a>
                                    <a href="#" class="btn btn-primary">View More</a>
                                </div>
                            </div>
                        </div>

                    </div>
                })
            } 
        </div>
    </div>
  )
}
