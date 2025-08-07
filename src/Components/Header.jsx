import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header>
            <div>
                Logo
            </div>

            <nav>
                <Link>Home Page</Link>
                <Link>About Page</Link>
                <Link>User Page</Link>
            </nav>
        </header>
    )
}

export default Header