import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import Edit from './edit';
import metadata from './block.json';

registerBlockType( metadata.name, {
	...metadata,
	edit: Edit,
	save: ({ attributes }) => {
		const {
			classDiv,
			styleDiv,
		} = attributes;


		return <div
			className={classDiv}
			style={styleDiv}
		>
			<InnerBlocks.Content />
		</div>
	},
} );
