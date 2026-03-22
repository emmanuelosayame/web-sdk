<script lang="ts">
	import { Graphics, Container } from 'pixi-svelte';
	import * as PIXI from 'pixi.js';

	type Props = {
		width?: number;
		height?: number;
		x?: number;
		y?: number;
	};

	const { width = 400, height = 400, x = 0, y = 0 }: Props = $props();

	// Draw a stylized castle logo using Pixi Graphics
	const drawCastle = (g: PIXI.Graphics) => {
		const w = width;
		const h = height;
		const color = 0x8b4513; // SaddleBrown or a stone-like color
		const accentColor = 0xa0522d; // Sienna
		const gateColor = 0x000000;

		g.clear();

		// Main Castle Body
		g.rect(-w * 0.3, -h * 0.2, w * 0.6, h * 0.4);
		g.fill({ color });

		// Left Tower
		g.rect(-w * 0.5, -h * 0.4, w * 0.2, h * 0.6);
		g.fill({ color: accentColor });

		// Right Tower
		g.rect(w * 0.3, -h * 0.4, w * 0.2, h * 0.6);
		g.fill({ color: accentColor });

		// Battlements (Merlons) on towers
		const merlonSize = w * 0.05;
		for (let i = 0; i < 3; i++) {
			g.rect(-w * 0.5 + i * merlonSize * 1.5, -h * 0.45, merlonSize, merlonSize);
			g.rect(w * 0.3 + i * merlonSize * 1.5, -h * 0.45, merlonSize, merlonSize);
		}
		g.fill({ color: 0x555555 });

		// Gate
		g.roundRect(-w * 0.1, h * 0, w * 0.2, h * 0.2, 20);
		g.fill({ color: gateColor });
	};
</script>

<Container {x} {y}>
	<Graphics draw={drawCastle} />
</Container>
