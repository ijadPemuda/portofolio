import './css/portofolio.css'

import Navbar from "../components/navbar"
import HeroSection from '../components/heroSection'

function Portofolio() {
    return (
        <>
            <Navbar />

            <main className="d-flex flex-column container-fluid px-0 ">
                <HeroSection />
            </main>
        </>
    )
}
export default Portofolio