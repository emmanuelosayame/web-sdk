<script lang="ts">
	import { Rectangle, Sprite } from 'pixi-svelte';
	import { FadeContainer } from 'components-pixi';
	import { SECOND } from 'constants-shared/time';

	import { getContext } from '../game/context';

	const context = getContext();
	const canvas = $derived(context.stateLayoutDerived.canvasSizes());

	const imageWidth = 2017;
	const imageHeight = 1100;

	const coverScale = $derived.by(() => {
		const scaleX = canvas.width / imageWidth;
		const scaleY = canvas.height / imageHeight;
		return Math.max(scaleX, scaleY);
	});

	const showBaseBackground = $derived(context.stateGame.gameType === 'basegame');
	const showFeatureBackground = $derived(context.stateGame.gameType === 'freegame');
</script>

<Rectangle {...canvas} backgroundColor={0x000000} zIndex={-3} />

<FadeContainer show={showBaseBackground} duration={SECOND} zIndex={-2}>
	<Sprite
		key="staticBackground"
		x={canvas.width / 2}
		y={canvas.height / 2}
		scale={coverScale}
		anchor={0.5}
	/>
</FadeContainer>

<FadeContainer show={showFeatureBackground} duration={SECOND} zIndex={-1}>
	<Sprite
		key="staticBackground"
		x={canvas.width / 2}
		y={canvas.height / 2}
		scale={coverScale}
		anchor={0.5}
	/>
</FadeContainer>
