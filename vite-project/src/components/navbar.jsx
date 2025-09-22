import { Link, useNavigate } from 'react-router-dom';

const Navbar = () =>{
    return (
        <>
            <Link to="/" className=" hover:text-[#FDCB58] pr-24 ">Home</Link>
            <Link to="/about" className=" hover:text-[#FDCB58]  ">About</Link>
        </>
    )
}
export default Navbar