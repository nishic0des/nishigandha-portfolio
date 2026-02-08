"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BackgroundParallax() {
	const bg = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = bg.current!;

		gsap.fromTo(
			el,
			{
				backgroundSize: "120%",
				filter: "blur(0px)",
			},
			{
				backgroundSize: "100%",
				filter: "blur(10px)",
				ease: "none",
				scrollTrigger: {
					trigger: document.body,
					start: "top top",
					end: "70% top",
					scrub: true,
				},
			}
		);
	}, []);

	return (
		<div className="bg-wrapper">
			<div ref={bg} className="site-bg" />
		</div>
	);
}
