import { Link } from "react-router-dom";
import { useState } from 'react'
import {
  Dialog,
  DialogPanel,
} from '@headlessui/react'
import {
  Bars3Icon,
  XMarkIcon,
  HomeModernIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import logo from "../assets/logo.png"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0  bg-white left-0 w-full shadow-md z-50">
      <nav className="mx-auto flex max-w-8xl items-center justify-between p-6 lg:px-8" aria-label="Global">

        {/* LOGO SECTION */}
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2">
            <img className="h-8 w-auto" src={logo} alt="HimTech Logo" />
          </a>
          <p className="text-2xl text-semibold text-blue-800">HIM</p><p className="text-2xl text-semibold text-blue-500">TECH</p>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="flex lg:hidden">
          <div
            type="button"
            className="-m-2.5 inline-flex text-gray-900 items-center justify-center rounded-md p-2.5 text-white-700 "
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden lg:flex text-left lg:gap-x-9">
          <div className="text-blue-700">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
          </div>

          {/* {['What we build', 'What we do', 'Who we are', 'Contact Us'].map((item) => (
            <a key={item} href="#whatwebuild" className="text-sm font-medium leading-6 text-gray-800 hover:text-blue-600 transition-colors ">
              {item}

            </a>
          ))} */}
          <a href="#whatwebuild" className="text-sm font-medium leading-6 text-gray-800 hover:text-blue-600 transition-colors ">
            What We Build

          </a>
          <a href="#whatwedo" className="text-sm font-medium leading-6 text-gray-800 hover:text-blue-600 transition-colors ">
            What We Do
          </a>
          <a href="#whatweare" className="text-sm font-medium leading-6 text-gray-800 hover:text-blue-600 transition-colors ">
            Who We Are

          </a>
          <a href="#client" className="text-sm font-medium leading-6 text-gray-800 hover:text-blue-600 transition-colors ">
            Our Client

          </a>
          <a href="#contactus" className="text-sm font-medium leading-6 text-gray-800 hover:text-blue-600 transition-colors ">
            Contact Us

          </a>

          {/* Search Input (Integrated here) */}
          {/* <div className="hidden md:flex items-center gap-2">
             <input 
                placeholder="Search..." 
                className="border border-gray-300 rounded-full px-3 py-1 text-sm focus:outline-none focus:border-blue-500 text-gray-700 w-32 focus:w-48 transition-all dark:border-white dark:text-white" 
             />
          </div> */}
        </div>


        
      </nav>

      {/* MOBILE MENU DIALOG */}
      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">

          {/* Mobile Header */}
          <div className="flex items-center justify-between">
            {/* <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2">
              <img className="h-8 w-auto" src={logo} alt="" />
              <span className="text-sm font-bold text-blue-600">HimTech</span>
            </a> */}
            <div
              type="button"
              className="-m-2.5 flex text-right rounded-md p-2.5 text-gray-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6 text-right" aria-hidden="true" />
            </div>
          </div>

          {/* Mobile Links */}
          <div className="flex  mt-6 ">
            <div className=" divide-y divide-white">
              <div className="text-center w-full">
                <a
                  href="#"
                  className="text-blue-700 block text-center hover:bg-gray-100 rounded-lg  py-2 text-base font-semibold "
                >
                  Home
                </a>
                {/* {['What we build', 'What we do', 'Who we are', 'Contact us'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="hover:text-blue-500 block hover:bg-gray-100 rounded-lg px-30 py-2 text-base font-semibold leading-7 text-gray-800 "
                  >
                    {item}
                  </a>
                ))} */}
                <div className=" flex flex-col items-center ">
                  <a href="#whatwebuild"
                    onClick={() => {
                      const section = document.getElementById("whatwebuild");

                    }}
                    className="thover:text-blue-500 block hover:bg-gray-100 rounded-lg px-30 py-2 text-base font-semibold leading-7 text-gray-800 ">
                    What We Build

                  </a>
                  <a href="#whatwedo" className="hover:text-blue-500 block hover:bg-gray-100 rounded-lg px-30 py-2 text-base font-semibold leading-7 text-gray-800">
                    What We Do
                  </a>
                  <a href="#whatweare" className="hover:text-blue-500 block hover:bg-gray-100 rounded-lg px-30 py-2 text-base font-semibold leading-7 text-gray-800">
                    Who We Are

                  </a>
                  <a href="#contactus" className="hover:text-blue-500 block hover:bg-gray-100 rounded-lg px-30 py-2 text-base font-semibold leading-7 text-gray-800">
                    Contact Us

                  </a>
                </div>
              </div>
              <div className="py-6">
                {/* <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Log in
                </a> */}
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}