/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { experience } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceStoryboard() {
	useEffect(() => {
		gsap.utils.toArray(".story-panel").forEach((panel: any) => {
			const content = panel.querySelector(".story-content");
			const accent = panel.querySelector(".story-accent");

			// Panel enters
			gsap.fromTo(
				panel,
				{ y: 120, opacity: 0, scale: 0.96 },
				{
					y: 0,
					opacity: 1,
					scale: 1,
					scrollTrigger: {
						trigger: panel,
						start: "top 75%",
						end: "top 40%",
						scrub: true,
					},
				},
			);

			// Inner parallax
			gsap.fromTo(
				content,
				{ y: 40 },
				{
					y: -40,
					scrollTrigger: {
						trigger: panel,
						start: "top bottom",
						end: "bottom top",
						scrub: true,
					},
				},
			);

			// Accent sweep
			gsap.fromTo(
				accent,
				{ x: "-20%" },
				{
					x: "20%",
					scrollTrigger: {
						trigger: panel,
						start: "top bottom",
						end: "bottom top",
						scrub: true,
					},
				},
			);
		});
		// gsap.to(".story-line", {
		// 	height: "100%",
		// 	ease: "none",
		// 	scrollTrigger: {
		// 		trigger: ".storyboard",
		// 		start: "top top",
		// 		end: "bottom bottom",
		// 		scrub: true,
		// 	},
		// });
		gsap.to(".story-line", {
			height: "100%",
			ease: "none",
			scrollTrigger: {
				trigger: ".storyboard",
				start: "top -90%", // Start much later (closer to cards)
				end: "bottom 10%", // End much earlier
				scrub: true,
			},
		});
	}, []);

	return (
		<section className="storyboard">
			<div className="story-line" />

			{experience.map((exp, i) => (
				<div
					key={exp.company}
					className="story-panel"
					style={{ "--c": exp.color } as any}>
					<div className="story-accent" />
					<div className="story-content">
						<h2>{exp.role}</h2>
						<h3>{exp.company}</h3>
						<span>{exp.period}</span>
						<ul>
							{exp.description.map((d) => (
								<li key={d}>{d}</li>
							))}
						</ul>
					</div>
				</div>
			))}
		</section>
	);
}
