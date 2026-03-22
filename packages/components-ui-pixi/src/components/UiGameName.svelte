<script lang="ts">

	import { Text, REM } from 'pixi-svelte';
	import { WHITE } from 'constants-shared/colors';

	type Props = {
		name: string;
	};

	const props: Props = $props();
	const textProps = {
		style: {
			fontFamily: 'proxima-nova',
			fontSize: REM * 1.5,
			fontWeight: '600',
			lineHeight: REM * 2,
			fill: WHITE,
		},
	} as const;
</script>

<Text text={props.name} x={5} {...textProps} />
