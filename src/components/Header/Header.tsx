import { HeaderContainer, Logo, Nav, NavLink } from './style';

export default function Header() {
  return (
    <HeaderContainer>
      <Logo>MyApp</Logo>
      <Nav>
        <NavLink href="/">Home</NavLink>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/services">Services</NavLink>
        <NavLink href="/contact">Contact</NavLink>
      </Nav>
    </HeaderContainer>
  );
}
