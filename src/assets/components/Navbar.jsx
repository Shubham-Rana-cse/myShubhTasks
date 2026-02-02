import logo from '../svgs/logo.svg';

const Navbar = () => {
    return (
        <nav className='bg-white h-10 flex justify-center gap-10 items-center m-2 rounded-xl lg:h-16'>
            <span className='font-bold text-lg cursor-pointer flex gap-1 items-center'>
                <img className="invert size-5" src={logo} alt="" />
                myTasks
            </span>
            <ul className='list-none flex gap-5 pl-3'>
                <li className='cursor-pointer hover:font-bold'><a  href="#">Home</a></li>
                <li className='cursor-pointer hover:font-bold'><a  href="https://www.linkedin.com/in/shubham-rana45/">LinkedIn</a></li>
                <li className='cursor-pointer hover:font-bold'><a  href="https://github.com/Shubham-Rana-cse">GitHub</a></li>
            </ul>
        </nav>
    )
}

export default Navbar