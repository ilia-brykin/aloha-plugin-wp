/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	InnerBlocks,
	useBlockProps,
} from '@wordpress/block-editor';
import { PanelBody, TextControl, TextareaControl } from '@wordpress/components';

import './editor.scss';

const blockClassName = 'a_container';
const childClassName = 'a_container__child';

const styleStringToObject = ( styleString = '' ) => {
	return styleString
		.split( ';' )
		.map( ( rule ) => rule.trim() )
		.filter( Boolean )
		.reduce( ( acc, rule ) => {
			const [ property, value ] = rule.split( ':' );
			if ( ! value ) {
				return acc;
			}
			const camelCasedProperty = property
				.trim()
				.replace( /-([a-z])/g, ( match, char ) => char.toUpperCase() );

			if ( camelCasedProperty ) {
				acc[ camelCasedProperty ] = value.trim();
			}
			return acc;
		}, {} );
};

export default function Edit( { attributes, setAttributes } ) {
	const { containerClass, containerStyle, childClass, childStyle } =
		attributes;

	const mergedContainerClass = [ blockClassName, containerClass ]
		.filter( Boolean )
		.join( ' ' );

	const mergedChildClass = [ childClassName, childClass ]
		.filter( Boolean )
		.join( ' ' );

	const blockProps = useBlockProps( {
		className: mergedContainerClass,
		style: styleStringToObject( containerStyle ),
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Container', 'aloha-plugin-wp' ) }>
					<TextControl
						label={ __(
							'Additional container classes',
							'aloha-plugin-wp'
						) }
						value={ containerClass }
						onChange={ ( value ) =>
							setAttributes( { containerClass: value } )
						}
						help={ __(
							'Separate multiple classes with spaces.',
							'aloha-plugin-wp'
						) }
					/>
					<TextareaControl
						label={ __(
							'Container inline styles',
							'aloha-plugin-wp'
						) }
						value={ containerStyle }
						onChange={ ( value ) =>
							setAttributes( { containerStyle: value } )
						}
						help={ __(
							'Example: background-color: #f0f0f0; padding: 20px;',
							'aloha-plugin-wp'
						) }
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Child container', 'aloha-plugin-wp' ) }
					initialOpen={ false }
				>
					<TextControl
						label={ __(
							'Additional child classes',
							'aloha-plugin-wp'
						) }
						value={ childClass }
						onChange={ ( value ) =>
							setAttributes( { childClass: value } )
						}
						help={ __(
							'Separate multiple classes with spaces.',
							'aloha-plugin-wp'
						) }
					/>
					<TextareaControl
						label={ __( 'Child inline styles', 'aloha-plugin-wp' ) }
						value={ childStyle }
						onChange={ ( value ) =>
							setAttributes( { childStyle: value } )
						}
						help={ __(
							'Example: max-width: 960px; margin: 0 auto;',
							'aloha-plugin-wp'
						) }
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<div
					className={ mergedChildClass }
					style={ styleStringToObject( childStyle ) }
				>
					<InnerBlocks />
				</div>
			</div>
		</>
	);
}
