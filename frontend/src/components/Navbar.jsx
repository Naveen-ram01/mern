import { useAuth } from '../context/AuthContext';
export default function Navbar(){ const { user, logout } = useAuth(); return <nav className="nav"><b>CEOFactory CRM</b><div>{user && <><span>{user.name}</span><button onClick={logout}>Logout</button></>}</div></nav>; }
