import LogoImage from "./../images/travel-logo-icon.png"
import Chef from "./Chef.js"
import Main from "./Main.js"
import Travel from "./Travel.js"
import {useState} from "react"
export default function Header(){
    const [currentPage, setCurrentPage] = useState("Home")
    const [isActive, setIsActive] = useState(false)

    function RenderPage(){
        switch(currentPage){
            case 'Home':
                return <Main/>
            case 'Travel logs':
                return <Travel/>
            case 'Chef app':
                return <Chef />
            default:
                return <Main />
        }
    }

    return(
        <>
            <nav className="navbar">
                <img src = {LogoImage} alt="Logo" />
                <h1>Shahin's Travel Journal</h1>
                <div className="AnchorContainer">
                    <button className="navButton" onClick={() =>setCurrentPage("Home")}>Home</button>
                    <button className="navButton" onClick={() =>setCurrentPage("Travel logs")}>Travel logs</button>
                    <button className="navButton" onClick={() =>setCurrentPage("Chef app")}>Chef app</button>
                </div>
            </nav>
            <main>
                {RenderPage()}
            </main>
        </>
        
    )
}