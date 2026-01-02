import { Link } from "react-router-dom"
import { categoryList } from "../data"

function Header()
{
    return (
        <><header className=" bg-green-400 text-center py-4 ">
            <h1 className="font-bold text-2xl">this is header</h1></header>
        <nav className="text-center space-x-6 bg-green-700 text-white py-2">
            <Link to="">Home</Link>
            {categoryList.slice(0,9).map((a)=><Link to={`/category/${a.slug}`} key={a.slug}>{a.name}</Link>)}
            <Link to="/about">about</Link>
            <Link to="/contact">contact</Link>
        </nav>
        </>
    )
}
export default Header