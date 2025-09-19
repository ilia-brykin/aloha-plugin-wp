import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import './style.scss';

import Edit from './edit';
import metadata from './block.json';

registerBlockType( metadata.name, {
	...metadata,
	edit: Edit,
	save: ({ attributes }) => {
		const {
			containerClass,
			containerStyle,
			childClass,
			childStyle,
		} = attributes;

		const mergedContainerClass = ['a_container', containerClass].filter(Boolean).join(' ');
		const mergedChildClass = ['a_container__child', childClass].filter(Boolean).join(' ');

		return <div
			className={mergedContainerClass}
			style={containerStyle}
		>
			<div
				className={mergedChildClass}
				style={childStyle}>
				<InnerBlocks.Content />
			</div>
		</div>
	},
} );
