import '../utility.css'
import './heroSectionStyle.css'

function HeroSection() {
    return (
        <section className="d-flex container-fluid px-0 h-100">
            <div className="d-flex justify-content-center align-items-center left-side p-5 col-lg-6 col-md-6 h-100 border-end border-dark border-4">
                <div className='d-flex flex-column align-items-start w-100 h-100'>
                    <div className='electric-purple p-2'>
                        <p className='text-white fs-5 mb-0 fw-semibold'>HEY, I'M IJAD   👋</p>
                    </div>

                    <p className='archivo-black fw-bold header'>BACKEND <br /> ENGINEER</p>
                    <p className='space-mono'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit in ut fugiat quasi eveniet</p>

                    <div className='d-flex gap-3'>
                        <button className='btn lime-green px-4 py-3 rounded-0 border border-black border-4 box-shadow space-mono fw-bold'>VIEW MY WORK    <i className="bi bi-arrow-up-right"></i></button>
                        <button className='btn bg-white px-4 py-3 rounded-0 border border-black border-4 box-shadow space-mono fw-bold'>DOWNLOD MY CV    <i className="bi bi-arrow-down"></i></button>
                    </div>

                    <div className='d-flex flex-column mt-5'>
                        <p className='space-mono fw-semibold fs-6'>CONNECT WITH ME</p>

                        <div className='d-flex gap-3'>
                            <button className='btn box-shadow border border-black border-5 rounded-0 fs-2 bg-white d-flex align-items-center justify-content-center'><i className="bi bi-github"></i></button>
                            <button className='btn box-shadow border border-black border-5 rounded-0 fs-2 bg-white d-flex align-items-center justify-content-center'><i className="bi bi-instagram"></i></button>
                            <button className='btn box-shadow border border-black border-5 rounded-0 fs-2 bg-white d-flex align-items-center justify-content-center'><i className="bi bi-envelope-fill"></i></button>
                            <button className='btn box-shadow border border-black border-5 rounded-0 fs-2 bg-white d-flex align-items-center justify-content-center'><i className="bi bi-whatsapp"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection