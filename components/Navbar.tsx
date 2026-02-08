"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navItems = [
	{ id: "home", label: "Home" },
	{ id: "about", label: "About" },
	{ id: "skills", label: "Skills" },
	{ id: "projects", label: "Projects" },
	{ id: "experience", label: "Experience" },
	{ id: "contact", label: "Contact" },
];

export const Navbar = () => {
	const { scrollY } = useScroll();
	const [scrolled, setScrolled] = useState(false);
	const [active, setActive] = useState("home");

	useMotionValueEvent(scrollY, "change", (latest) => {
		setScrolled(latest > 20);
	});

	const handleClick = (id: string) => {
		setActive(id);
		const el = document.getElementById(id);
		if (el) {
			el.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	return (
		<motion.nav
			initial={{ opacity: 0, y: -16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.55, ease: "easeOut" }}
			className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
			<div
				className={`flex w-full max-w-4xl items-center justify-between rounded-full border border-white/10 bg-black/30 px-4 py-2 shadow-lux-soft backdrop-blur-xl
        transition-all duration-300
        ${scrolled ? "py-2 border-white/15 bg-black/60" : "py-3"}`}>
				<Link
					href="#home"
					onClick={() => handleClick("home")}
					className="flex items-center gap-2">
					<span className="text-sm font-light tracking-[0.25em] uppercase text-textMuted">
						NISHI
					</span>
					<span className="h-[1px] w-6 bg-accent/70" />
				</Link>

				<div className="hidden items-center gap-1 md:flex">
					{navItems.map((item) => (
						<button
							key={item.id}
							onClick={() => handleClick(item.id)}
							className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition
              ${
								active === item.id
									? "text-textPrimary"
									: "text-textMuted hover:text-textPrimary/90"
							}`}>
							{active === item.id && (
								<motion.span
									layoutId="nav-pill"
									className="absolute inset-0 rounded-full bg-accentSoft"
									transition={{ type: "spring", stiffness: 400, damping: 30 }}
								/>
							)}
							<span className="relative z-10">{item.label}</span>
						</button>
					))}
				</div>

				{/* Mobile icon placeholder (you can wire a sheet later) */}
				<div className="flex items-center gap-2 md:hidden">
					<button
						onClick={() => {
							const menu = document.getElementById("mobile-nav");
							if (menu) menu.classList.toggle("hidden");
						}}
						className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40">
						<span className="sr-only">Toggle navigation</span>
						<div className="space-y-[3px]">
							<span className="block h-[1.5px] w-4 bg-textPrimary"></span>
							<span className="block h-[1.5px] w-4 bg-textPrimary"></span>
						</div>
					</button>
				</div>
			</div>

			{/* Simple mobile dropdown */}
			<div
				id="mobile-nav"
				className="absolute right-4 top-16 hidden w-48 rounded-2xl border border-white/15 bg-black/80 p-2 backdrop-blur-xl md:hidden">
				{navItems.map((item) => (
					<button
						key={item.id}
						onClick={() => handleClick(item.id)}
						className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-textMuted hover:bg-white/5 hover:text-textPrimary">
						{item.label}
					</button>
				))}
			</div>
		</motion.nav>
	);
};
