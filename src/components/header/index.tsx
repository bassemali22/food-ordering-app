import { Routes } from "../constants/enums";
import Link from "../Link";
import CartButton from "./Cart-Button";
import Navbar from "./Navbar";

function Header() {
  return (
    <header className="py-4 md:py-6">
      <div className="container flex justify-between items-center">
        <Link href={Routes.ROOT}>🍕 Pizza</Link>
        <Navbar />
        <CartButton />
      </div>
    </header>
  );
}

export default Header;
