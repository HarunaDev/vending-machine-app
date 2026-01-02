"use client";
import { navLinks } from "@/constants";
import Web3 from "web3";
// import Image from "next/image"
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
// import SplitText from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
// import { useState } from "react";

// window.ethereum for TypeScript
interface RequestArguments {
  method: string;
  params?: unknown[];
}
interface EthereumProvider {
  request: (args: RequestArguments) => Promise<unknown>;
  isMetaMask?: boolean;
  on?: (eventName: string, callback: (...args: unknown[]) => void) => void;
  removeListener?: (
    eventName: string,
    callback: (...args: unknown[]) => void
  ) => void;
}
declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  // let web3: Web3 | undefined
  // const [web3, setWeb3] = useState<string | null>(null);

  // connect wallet handler
  const connectWalletHandler = async () => {
    if (
      typeof window !== "undefined" &&
      typeof window.ethereum !== "undefined"
    ) {
      try {
        // request account access
        await window.ethereum.request({ method: "eth_requestAccounts" });
        // create new Web3 instance
        const web3 = new Web3(window.ethereum);
      } catch (error) {
        console.error("Error connecting to MetaMask:", error);
      }
    } else {
      //
      console.log("please install meta mask");
    }
  };
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
      },
    });

    navTween.fromTo(
      "nav",
      { backgroundColor: "transparent" },
      {
        backgroundColor: "#00000050",
        backgroundFilter: "blur(10px)",
        duration: 1,
        ease: "power1.inOut",
      }
    );
  });

  return (
    <nav>
      <div>
        <Link href="#home" className="flex items-center gap-2">
          {/* <Image src="/images/logo.png" alt='logo' width={18} height={18}/> */}
          <p>Cream dela</p>
        </Link>

        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link href={`#${link.id}`}>{link.title}</Link>
            </li>
          ))}
        </ul>

        <button
          onClick={connectWalletHandler}
          className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg"
        >
          Connect Wallet
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
