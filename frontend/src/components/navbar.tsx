import '../utility.css'
import './navbarStyle.css'

function Navbar() {
    return (
        <nav className="container-fluid position-sticky top-0 d-flex justify-content-between align-items-stretch p-lg-0 p-3 bg-white">

            <div className="col-lg-2 col-md-2 lime-green d-flex justify-content-center align-items-center px-3 py-3 border-end border-black border-4 logo interactive">
                <p className="space-mono fw-semibold mb-0 d-flex almost-black">
                    IJADPEMUDA
                </p>
            </div>

            <div className="col-lg-4 justify-content-start bg-white py-5 sidebar border-end border-black border-4 flex-column position-fixed h-100 align-items-center gap-3 collapse" id='sidebar'>
                <button className='btn hot-pink rounded-0 w-75 box-shadow fs-5 border border-black border-4 w-75 d-flex justify-content-center text-white space-mono fw-semibold mb-4 interactive' type='button' data-bs-toggle="collapse" data-bs-target="#sidebar">Back</button>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5 box-shadow border border-black border-4 w-75 d-flex justify-content-center">Home</a>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5 box-shadow border border-black border-4 w-75 d-flex justify-content-center">Skills</a>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5 box-shadow border border-black border-4 w-75 d-flex justify-content-center">Certificate</a>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5 box-shadow border border-black border-4 w-75 d-flex justify-content-center">About</a>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5 box-shadow border border-black border-4 w-75 d-flex justify-content-center">FAQ</a>
            </div>

            <div className="col-lg-8 d-none d-lg-flex justify-content-center align-items-center gap-4">
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5">HOME</a>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5">SKILLS</a>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5">PROJECTS</a>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5">ABOUT</a>
                <a href="#" className="space-mono fw-semibold text-dark text-decoration-none fs-5">FAQ</a>
            </div>

            <div className="col-lg-2 col-md-1 col-sm-1 electric-purple d-flex justify-content-center align-items-center border-start border-black border-4 contact interactive">
                <button className="btn d-none d-lg-flex align-items-center justify-content-center p-2 h-100 w-100">
                    <span className="space-mono fw-semibold text-white fs-5 align-items-center contact-span d-lg-flex d-none gap-2">
                        Contact Me <i className="bi bi-arrow-right"></i>
                    </span>
                </button>

                <button className='btn d-flex d-lg-none align-items-center justify-content-center p-2 h-100 w-100 navbar-toggler' type='button' data-bs-toggle="collapse" data-bs-target="#sidebar" aria-controls='sidebar' aria-expanded="false">
                    <i className="bi bi-list d-lg-none d-flex align-items-center justify-content-center text-white fs-3 h-100 w-100"></i>
                </button>
            </div>

        </nav>
    )
}

export default Navbar
