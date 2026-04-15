import Bottomnav from "./Bottomnav";
import Middlenav from "./Middlenav";
import Topnav from "./Topnav";

export default function Navbar() {
  return (
    <>
      <header className="w-full">
        <Topnav />
        <Middlenav />
        <Bottomnav />
      </header>
    </>
  );
}
