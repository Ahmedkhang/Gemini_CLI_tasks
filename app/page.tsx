import React from 'react';

// A simple hamburger menu icon component for mobile view
const MenuIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);



export default function CanvaLandingPage() {

  const navLinks = ["Design", "Product", "Plans", "Business", "Education", "Help"];



  return (

    <div className="min-h-screen bg-white font-sans">

      {/* Combined Hero and Header Section */}

      <div className="relative bg-gradient-to-b from-[#a855f7] to-[#06b6d4] text-white overflow-hidden">

        

        {/* Header */}

        <header className="absolute top-0 left-0 right-0 z-20">

          <div className="container mx-auto px-4 sm:px-6 lg:px-8">

            <div className="flex items-center justify-between h-20">

              {/* Left side: Logo and Nav Links */}

              <div className="flex items-center space-x-8">

                <a href="#" className="text-2xl font-bold italic">

                  Canva

                </a>

                <nav className="hidden md:flex space-x-6">

                  {navLinks.map((link) => (

                    <a

                      key={link}

                      href="#"

                      className="text-sm font-medium hover:underline transition-colors"

                    >

                      {link}

                    </a>

                  ))}

                </nav>

              </div>



              {/* Right side: Buttons */}

              <div className="hidden md:flex items-center space-x-4">

                <a

                  href="#"

                  className="px-4 py-2 text-sm font-bold bg-purple-600 rounded-md hover:bg-purple-700 transition-all"

                >

                  Sign up

                </a>

                <a

                  href="#"

                  className="px-4 py-2 text-sm font-medium text-gray-800 bg-white rounded-md hover:bg-gray-100 transition-all"

                >

                  Log in

                </a>

              </div>



              {/* Mobile Menu Button */}

              <div className="md:hidden">

                <button className="p-2 rounded-md hover:bg-white/20">

                  <MenuIcon className="w-6 h-6" />

                </button>

              </div>

            </div>

          </div>

        </header>



        {/* Hero Content */}

        <main className="relative pt-20">

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-40">

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">

              A new era

              <br />

              of imagination

            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-lg text-white/90">

              Discover a whole new world of skills and tools designed to put your imagination to work.

            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

              <a

                href="#"

                className="px-8 py-3 text-base font-bold text-gray-900 bg-white rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300"

              >

                Start designing for free

              </a>

              <a

                href="#"

                className="px-8 py-3 text-base font-bold text-white bg-gray-800/80 rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300"

              >

                Explore our launches

              </a>

            </div>

          </div>

        </main>

      </div>

      {/* The rest of the page content would go here */}

    </div>

  );

}
