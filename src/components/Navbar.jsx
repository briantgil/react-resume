import { Link } from 'react-router';

function Navbar() {

  return (
    <>
        <nav className="nav">
            {/*<a class="nav-link" href="https://github.com/briantgil" target="_blank">GitHub</a>
            <a class="nav-link" href="https://gitlab.com/briantgil" target="_blank">GitLab</a>            
            <a class="nav-link" href="https://www.linkedin.com/in/brian-gil-a65660112" target="_blank">LinkedIn</a>
            <a class="nav-link" href="https://x.com/_BrianTGil" target="_blank">X</a>            
            <a class="nav-link" href="https://www.hackerrank.com/profile/gilb1" target="_blank">HackerRank</a>
            <a class="nav-link" href="https://briantgil.com" target="_blank">About</a>*/}
            <Link className="nav-link" to="/" >Home</Link>
            <Link className="nav-link" to="/about" >About</Link>
        </nav>

    </>
  )
}

export default Navbar
