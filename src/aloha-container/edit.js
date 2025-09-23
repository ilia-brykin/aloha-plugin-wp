/**
 * WordPress dependencies
 */
import { useRef, useState } from '@wordpress/element';
import { BlockControls, InnerBlocks, useBlockProps } from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton, Popover, TextControl } from '@wordpress/components';

import './editor.scss';

const BASE_CLASS = 'a_container';
const BASE_CLASS_CHILD = 'a_container__child';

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
		containerClass = '',
		childClass = '',
		containerStyle = '',
		childStyle = '',
	} = attributes;
	const [open, setOpen] = useState(false);
	const btnRef = useRef(null);

	const containerProps = useBlockProps({
		className: [BASE_CLASS, containerClass].filter(Boolean).join(' '),
		style: styleStringToObject(containerStyle),
	});

	const childProps = useBlockProps({
		className: [BASE_CLASS_CHILD, childClass].filter(Boolean).join(' '),
		style: styleStringToObject(childStyle),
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
							label="Container class"
							value={containerClass}
							onChange={(v) => setAttributes({ containerClass: v })}
						/>
					</div>
					<div style={{ padding: 12, width: 280 }}>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Container-child class"
							value={childClass}
							onChange={(v) => setAttributes({ childClass: v })}
						/>
					</div>
					<div style={{ padding: 12, width: 280 }}>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Container styles"
							value={containerStyle}
							onChange={(v) => setAttributes({ containerStyle: v })}
						/>
					</div>
					<div style={{ padding: 12, width: 280 }}>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label="Container-child styles"
							value={childStyle}
							onChange={(v) => setAttributes({ childStyle: v })}
						/>
					</div>
				</Popover>
			)}
			<div { ...containerProps }>
				<div
					className="a_editor_div__label"
					title={containerClass}
				>Aloha Container: "{ containerClass }"</div>
				<div
					{ ...childProps }
				>

					<InnerBlocks />
				</div>
			</div>
		</>
	);
}
