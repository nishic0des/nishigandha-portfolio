"use client";
import { useEffect, useRef, useState } from "react";

export default function ThemeLamp() {
	const [on, setOn] = useState(false);
	const lamp = useRef<HTMLDivElement>(null);
	const audio = useRef<HTMLAudioElement | null>(null);

	useEffect(() => {
		document.documentElement.classList.toggle("light", on);
	}, [on]);

	useEffect(() => {
		audio.current = new Audio("/click.mp3");
		audio.current.volume = 0.4;
	}, []);

	const pull = () => {
		setOn(!on);
		audio.current?.play();

		const el = lamp.current;
		if (!el) return;

		el.animate(
			[
				{ transform: "translateY(0px)" },
				{ transform: "translateY(18px)" },
				{ transform: "translateY(0px)" },
			],
			{
				duration: 500,
				easing: "cubic-bezier(.25,1.5,.5,1)",
			}
		);
	};

	return (
		<div ref={lamp} className={`lamp-real ${on ? "on" : ""}`} onClick={pull}>
			<img src="/bulb.png" className="bulb-svg" alt="Bulb" />
			<div className="cord-real" />
		</div>
	);
}
