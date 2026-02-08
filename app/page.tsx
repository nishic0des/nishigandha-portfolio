import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import About from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import ThemeLamp from "@/components/ThemeLamp";
import AboutPage from "./about/page";
import ExperiencePage from "./experience/page";

export const metadata: Metadata = {
	title: "Nishigandha | Portfolio",
	description:
		"App developer & full-stack engineer building elegant experiences.",
};

export default function HomePage() {
	return (
		<div className="relative min-h-screen text-textPrimary">
			{/* glow behind content */}
			<BackgroundCanvas />
			<ThemeLamp />

			<Navbar />

			<main className="relative mx-auto flex max-w-6xl flex-col gap-32 px-4 pb-24 pt-32 md:pt-40">
				<section id="home">
					<div className="min-h-screen"></div>
				</section>

				<section id="about">
					<AboutPage />
				</section>

				<section id="experience">
					<ExperiencePage />
				</section>

				<section id="contact">
					<Contact />
				</section>
			</main>
		</div>
	);
}
