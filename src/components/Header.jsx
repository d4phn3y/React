import React from 'react'
import { Link } from 'react-router-dom'
import logo from "../assets/images/logo.svg"
import logo2 from "../assets/images/logo2.svg"
import { useLocalStorage } from '@uidotdev/usehooks'

function Header() {
    const [user, setUser] = useLocalStorage("user", null)
    const [card, setCard] = useLocalStorage("card", [])

    const handleLogout = event => {
        setUser(null)
    }

return (
    <header className="h-20 bg-white border-b border-gray-200">
        <div className="container mx-auto h-20 flex justify-between items-center px-4">
            <Link to="/">
                <img src={logo} alt="logo" className="h-10 w-auto" />
            </Link>
            <nav>
                <ul className="flex gap-4 items-center">
                    <li><Link to="/" className="font-semibold font-sans text-green-400">Home</Link></li>
                    <li><Link to="/drinks" className="font-semibold font-sans text-green-400">Drinks</Link></li>
                    <li><Link to="/alcoholic" className="font-semibold font-sans text-green-400">Types</Link></li>
                    <li><Link to="/favorites" className="font-semibold font-sans text-green-400">Favorites</Link></li>
                    <li><Link to="/card" className="font-semibold font-sans text-green-400">Card ({card?.filter(item => Object.keys(item).length > 0).length})</Link></li> 
                    {
                        user != null ?  <>
                            <li><Link to="/dashboard" className="font-semibold font-sans text-green-400">Dashboard</Link></li>
                            <li><button onClick={handleLogout} to="" className="font-semibold font-sans text-green-400">Logout</button></li>
                        </> : <>
                            <li><Link to="/login"  className="font-semibold font-sans text-green-400">Login</Link></li>
                            <li><Link to="/register"  className="font-semibold font-sans text-green-400">Register</Link></li>
                        </>
                    }
                    
                </ul>
            </nav>
        </div>
    </header>
    )
}

export default Header