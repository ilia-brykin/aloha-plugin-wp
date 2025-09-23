/**
 * WordPress dependencies
 */
import { useRef, useState } from '@wordpress/element';
import { BlockControls, InnerBlocks, useBlockProps } from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton, Popover, TextControl } from '@wordpress/components';

import './editor.scss';


// string "a:1; b-c: 2px" -> { a: "1", bC: "2px" }
const styleStringToObject = (str = '') =>
	str
		.split(';')
		.map(r => r.trim())
		.filter(Boolean)
		.reduce((acc, rule) => {
			const [prop, val] = rule.split(':');
			if (!val) return acc;
			const camel = prop.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
			acc[camel] = val.trim();
			return acc;
		}, {});

export default function Edit( { attributes, setAttributes } ) {
	const {
		classDiv = '',
		styleDiv = '',
	} = attributes;
	const [open, setOpen] = useState(false);
	const btnRef = useRef(null);

	const divProps = useBlockProps({
		className: ["a_editor_div", classDiv].filter(Boolean).join(' '),
		style: styleStringToObject(styleDiv),
	});

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						ref={btnRef}
						onClick={() => setOpen((v) => !v)}
					>
						Options
					</ToolbarButton>
				</ToolbarGroup>
			</BlockControls>

			{open && (
				<Popover
					anchor={btnRef.current}
					placement="bottom-start"
					onClose={() => setOpen(false)}
				>
					<div style={{ padding: 12, width: 280 }}>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Div class"
							value={classDiv}
							onChange={(v) => setAttributes({ classDiv: v })}
						/>
					</div>
					<div style={{ padding: 12, width: 280 }}>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Div styles"
							value={styleDiv}
							onChange={(v) => setAttributes({ styleDiv: v })}
						/>
					</div>
				</Popover>
			)}
			<div { ...divProps }>
				<div
					className="a_editor_div__label"
					title={classDiv}
				>Aloha div: "{ classDiv }"</div>
				<InnerBlocks />
			</div>
		</>
	);
}
