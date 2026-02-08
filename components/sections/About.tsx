"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { expertise } from "@/data/expertise";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
	const cardsRef = useRef<HTMLDivElement[]>([]);

	// const layout = [
	// 	{ x: -420, y: -60 }, // top-left
	// 	{ x: 290, y: -10 }, // top-center
	// 	{ x: 1060, y: -60 }, // top-right

	// 	{ x: -200, y: 420 }, // bottom-left
	// 	{ x: 290, y: 420 }, // bottom-center
	// 	{ x: 800, y: 400 }, // bottom-right
	// ];

	// const center = { x: 250, y: 200 };

	const layout = [
		{ x: -100, y: 100 }, // top-left: -200 + 100 = -100
		{ x: 250, y: 100 }, // top-center: 150 + 100 = 250
		{ x: 950, y: 400 }, // top-right: 850 + 100 = 950

		{ x: 250, y: 510 }, // bottom-left: 150 + 100 = 250
		{ x: 600, y: 100 }, // bottom-center: 500 + 100 = 600
		{ x: 600, y: 600 }, // bottom-right: 500 + 100 = 600
	];

	const center = { x: 600, y: 250 }; // Also move center: 500 + 100 = 600

	useEffect(() => {
		const cards = gsap.utils.toArray<HTMLElement>(".expertise-card");

		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: ".expertise-stage",
				start: "top center",
				end: "bottom center",
				scrub: true,
			},
		});

		cards.forEach((card, i) => {
			tl.fromTo(
				card,
				{
					x: center.x,
					y: center.y,
					scale: 0.3,
					opacity: 0,
				},
				{
					x: layout[i].x,
					y: layout[i].y,
					scale: 1,
					opacity: 1,
					ease: "expo.out",
				},
				0,
			);
		});
	}, []);

	useEffect(() => {
		const cards = gsap.utils.toArray<HTMLElement>(".expertise-card");
		const base = layout.map((p) => ({ x: p.x, y: p.y }));

		const move = (e: MouseEvent) => {
			const dx = (e.clientX / window.innerWidth - 0.5) * 60;
			const dy = (e.clientY / window.innerHeight - 0.5) * 60;

			cards.forEach((card, i) => {
				gsap.to(card, {
					x: base[i].x + dx * (i + 1) * 0.08,
					y: base[i].y + dy * (i + 1) * 0.08,
					duration: 0.5,
					ease: "power3.out",
				});
			});
		};

		window.addEventListener("mousemove", move);
		return () => window.removeEventListener("mousemove", move);
	}, []);

	return (
		<section className="expertise-stage">
			{expertise.map((item, i) => (
				<div className="expertise-anchor" key={item.title}>
					<div className="expertise-canvas">
						<div
							ref={(el) => {
								if (el) cardsRef.current[i] = el;
							}}
							className="expertise-card">
							<h3>{item.title}</h3>
							<p>{item.description}</p>

							<div className="stack">
								{item.stack.map((tech) => (
									<span key={tech}>{tech}</span>
								))}
							</div>
						</div>
					</div>
				</div>
			))}
		</section>
	);
}
