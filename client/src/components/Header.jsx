import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import Avatar from './Avatar';
import { Button } from '@/components/ui/button';
import { useSignOut } from '@/hooks/useSignOut';

const navClass = ({ isActive }) =>
  `rounded-md px-2 py-2 sm:px-3 text-sm font-semibold transition-colors hover:text-foreground ${
    isActive ? 'text-foreground underline decoration-stamp decoration-2 underline-offset-8' : 'text-muted-foreground'
  }`;

export default function Header() {
  const { currentUser } = useSelector((state) => state.user);
  const signOut = useSignOut();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-6 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap rounded-md font-bold" aria-label="Auth App home">
          <img src="/seal.svg" alt="" className="size-8" />
          <span className="hidden sm:inline">Auth App</span>
        </Link>
        <nav aria-label="Main" className="flex">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {currentUser ? (
            <>
              <Link to="/profile" aria-label="Your profile" className="flex items-center gap-2 rounded-full p-1 sm:pr-3 text-sm font-semibold hover:bg-secondary">
                <Avatar src={currentUser.profilePicture} name={currentUser.username} className="size-8" />
                <span className="hidden max-w-40 truncate sm:inline">{currentUser.username}</span>
              </Link>
              <Button variant="ghost" onClick={signOut} aria-label="Sign out">
                <LogOut /> <span className="hidden sm:inline">Sign out</span>
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" className="px-3"><Link to="/sign-in">Sign in</Link></Button>
              <Button asChild className="px-3 sm:px-4"><Link to="/sign-up">Create account</Link></Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
