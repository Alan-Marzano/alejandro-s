'use client'

import Link from "next/link";
import React, { useState } from "react";
import NavItem from "./NavItem";
import Image from "next/image";
import { useEffect } from "react";

const MENU_LIST = [
  { text: "Inicio", href: "/" },
  { text: "Nosotros", href: "/Nosotros" },
  { text: "Menu", href: "/Menu" },
  { text: "Sucursales", href: "/Sucursales" },
  { text: "Reservas", href: "/Reservas" },
];
const Navbar = () => {
  const [navActive, setNavActive] = useState(null);
  const [activeIdx, setActiveIdx] = useState(-1);


  useEffect(() => {
    const debounce = (fn) => {
      let frame;
      return (...params) => {

        if (frame) {
          cancelAnimationFrame(frame);
        }

        frame = requestAnimationFrame(() => {

          fn(...params);
        });
      }
    };

    const storeScroll = () => {
      document.documentElement.dataset.scroll = window.scrollY;
    }

    document.addEventListener('scroll', debounce(storeScroll), { passive: true });

    storeScroll();
  })

  return (
    <header>
      <nav className={`nav`}>
        <Link href={"/"} className="navbar-brand">
          <div onClick={() => setActiveIdx(-1)} className="c">
            <Image
              src="/log.jpg"
              width={100}
              height={100}
              priority={true}
              alt="logo"
              className="logg"
            ></Image>
            Alejandro&apos;s
          </div>
          
        </Link>
        <div
          className={`nav__menu-bar`}
          onClick={() => setNavActive(!navActive)}
        >
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className={`${navActive ? "active" : ""} nav__menu-list`}>
          {MENU_LIST.map((menu, idx) => (
            <div
              onClick={() => {
                setActiveIdx(idx);
                setNavActive(false);
              }}
              key={menu.text}
            >
              <NavItem active={activeIdx === idx}{...menu} />
            </div>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;