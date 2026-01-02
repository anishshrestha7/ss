import { Link } from "react-router-dom"
import { productList } from "../data"


function Home()
{
    return (
        <div className="container mx-auto">
            <h2>product list</h2>

            <div className="grid grid-cols-4 gap-4">

            {productList.map((a)=><div key={a.id} className="shadow p-4">
                <Link to={`/details/${a.id}`}>
                <img src={a.thumbnail} alt="" />{a.title}
                  </Link>
                {a.price}</div>)}
              
                </div>
        </div>
    )
}

export default Home