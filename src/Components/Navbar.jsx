// import React, { useState } from "react";
// import Logo from "../assets/Logo.png";
// import { FaCartFlatbed, FaWhatsapp } from "react-icons/fa6";
// import { CgProfile } from "react-icons/cg";
// import Login from "./Extra/Login";

// function Navbar() {
//   const [isOpen,setisOpen]=useState(false)
//   const [query, setQuery] = useState("");

//   const handleSearch = (e) => {
//     e.preventDefault();
//     console.log("Search query:", query);
//     setQuery("");
//   };

//   return (
//     <div className="flex items-center py-4 px-6 justify-between relative bg-black text-white shadow-lg">
//       {/* Logo */}
//       <div className="flex-shrink-0">
//         <img
//           src={Logo}
//           alt="Logo"
//           className="w-16 h-16 object-contain hover:scale-110 transition-transform"
//         />
//       </div>

//       {/* Centered Search */}
//       <div className="absolute left-1/2 transform -translate-x-1/2 w-1/2">
//         <form onSubmit={handleSearch} className="relative">
//           <input
//             type="text"
//             placeholder="Search..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="w-full px-4 py-2 rounded-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 
//                        focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 
//                        hover:shadow-md  transition-all"
//           />
//         </form>
//       </div>

//       {/* Right Icons */}
//       <div className="flex items-center space-x-10">
//         {/* Profile */}
//         <div className="flex flex-col items-center group cursor-pointer transform transition-all hover:scale-110">
//           <CgProfile onClick={()=>setisOpen(true)} className="w-6 h-6 text-gray-300 group-hover:text-yellow-400 transition-colors" />
//           <span className="block w-6 h-0.5 bg-yellow-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
//         </div>

//         {/* Cart */}
//         <div className="flex flex-col items-center group cursor-pointer transform transition-all hover:scale-110">
//           <FaCartFlatbed className="w-6 h-6 text-gray-300 group-hover:text-yellow-400 transition-colors" />
//           <span className="block w-6 h-0.5 bg-yellow-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
//         </div>

//         {/* WhatsApp */}
//         <div className="flex flex-col items-center group cursor-pointer transform transition-all hover:scale-110">
//           <FaWhatsapp className="w-6 h-6 text-green-400 group-hover:text-green-500 transition-colors" />
//           <span className="block w-6 h-0.5 bg-green-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
//         </div>
//         <Login isOpen={isOpen} setisOpen={setisOpen}/>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

import React from "react";
import { motion } from "framer-motion";

/**
 * Reusable Card component (React + Tailwind)
 * - Accessible, responsive, and themable (light/dark)
 * - Smooth hover animation (Framer Motion)
 * - Optional badge, price and actions
 *
 * Usage: <ProductCard title="Awesome UI Kit" description="Clean components for your next project." image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop" badge="NEW" price="$29" />
 */

export function ProductCard({
  title = "Awesome UI Kit",
  description = "Clean components for your next project.",
  image =
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
  badge = "NEW",
  price = "$29",
  onPrimary = () => alert("Added to cart"),
  onSecondary = () => alert("Learn more clicked"),
}) {
  return (
    <motion.article
      initial={{ y: 6, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative overflow-hidden rounded-2xl border border-zinc-200/60 bg-white/90 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-900/80"
      aria-label={title}
    >
      {/* Top media */}
      <div className="relative h-52 w-full overflow-hidden">
        <img
          src={image}
          alt="Card cover"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        {badge && (
          <div className="absolute left-3 top-3 select-none rounded-full bg-black/80 px-2.5 py-1 text-xs font-semibold tracking-wide text-white shadow dark:bg-white/90 dark:text-black">
            {badge}
          </div>
        )}
        {/* subtle gradient overlay for readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          {price ? (
            <div className="inline-flex items-baseline gap-1 rounded-full bg-zinc-100 px-3 py-1 text-sm font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
              <span>{price}</span>
            </div>
          ) : (
            <span className="sr-only">No price</span>
          )}

          <div className="flex gap-2">
            <button
              onClick={onSecondary}
              className="inline-flex items-center rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 active:scale-[.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              type="button"
            >
              Preview
            </button>
            <button
              onClick={onPrimary}
              className="inline-flex items-center rounded-xl bg-zinc-900 px-3.5 py-1.5 text-sm font-semibold text-white shadow transition-colors hover:bg-black active:scale-[.98] dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              type="button"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Glow on hover */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60" style={{
        background:
          "radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(59,130,246,0.20), transparent 40%)",
      }} />
    </motion.article>
  );
}

/**
 * Skeleton variant (for loading states)
 */
export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-zinc-200/60 bg-white/90 dark:border-zinc-800/70 dark:bg-zinc-900/80">
      <div className="h-52 w-full bg-zinc-200/70 dark:bg-zinc-800" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-2/3 rounded bg-zinc-200/70 dark:bg-zinc-800" />
        <div className="h-3 w-full rounded bg-zinc-200/70 dark:bg-zinc-800" />
        <div className="h-3 w-5/6 rounded bg-zinc-200/70 dark:bg-zinc-800" />
        <div className="mt-4 flex items-center justify-between">
          <div className="h-7 w-16 rounded-full bg-zinc-200/70 dark:bg-zinc-800" />
          <div className="flex gap-2">
            <div className="h-8 w-20 rounded-xl bg-zinc-200/70 dark:bg-zinc-800" />
            <div className="h-8 w-16 rounded-xl bg-zinc-200/70 dark:bg-zinc-800" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Demo page – export default for easy preview
 */
export default function CardDemo() {
  // Pointer glow effect: track mouse position inside the wrapper
  const handleMouseMove = (e) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--x", `${x}px`);
    target.style.setProperty("--y", `${y}px`);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-zinc-50 to-white p-6 text-zinc-900 dark:from-zinc-950 dark:to-zinc-900 dark:text-zinc-100">
      <div className="mx-auto grid max-w-5xl place-items-center gap-8 py-10">
        <header className="text-center">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">React + Tailwind Card</h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
            Copy the <code className="rounded bg-zinc-100 px-1 py-0.5 dark:bg-zinc-800">ProductCard</code> component into your project and customize props.
          </p>
        </header>

        <div className="w-full max-w-sm" onMouseMove={handleMouseMove}>
          <ProductCard />
        </div>

        {/* Skeleton preview */}
        <div className="w-full max-w-sm">
          <ProductCardSkeleton />
        </div>

        {/* Minimal code hint */}
        <pre className="mt-4 w-full max-w-2xl overflow-auto rounded-xl bg-zinc-900 p-4 text-xs text-zinc-100 shadow-lg">
{`import { ProductCard } from "./ProductCard";

export default function Example(){
  return (
    <div className="max-w-sm">
      <ProductCard
        title="Pro Design System"
        description="A set of polished, responsive components."
        image="https://images.unsplash.com/photo-1529336953121-adf3d9c0d8f5?q=80&w=1600&auto=format&fit=crop"
        badge="HOT"
        price="$49"
      />
    </div>
  );
}
`}
        </pre>
      </div>
    </div>
  );
}
