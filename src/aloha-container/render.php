<?php
/**
 * Server-side render callback for the Aloha Container block.
 *
 * @package AlohaPluginWp
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$container_custom_classes = isset( $attributes['containerClass'] ) ? (array) preg_split( '/\s+/', $attributes['containerClass'] ) : array();
$container_custom_classes = array_filter( array_map( 'sanitize_html_class', $container_custom_classes ) );
$container_classes        = array_merge( array( 'a_container' ), $container_custom_classes );
$container_style          = isset( $attributes['containerStyle'] ) ? trim( wp_strip_all_tags( $attributes['containerStyle'], true ) ) : '';

$wrapper_attributes = get_block_wrapper_attributes(
	array_filter(
		array(
			'class' => implode( ' ', $container_classes ),
			'style' => $container_style,
		)
	)
);

$child_custom_classes = isset( $attributes['childClass'] ) ? (array) preg_split( '/\s+/', $attributes['childClass'] ) : array();
$child_custom_classes = array_filter( array_map( 'sanitize_html_class', $child_custom_classes ) );
$child_classes        = array_merge( array( 'a_container__child' ), $child_custom_classes );
$child_style          = isset( $attributes['childStyle'] ) ? trim( wp_strip_all_tags( $attributes['childStyle'], true ) ) : '';

$child_attributes = sprintf(
	'class="%1$s"%2$s',
	esc_attr( implode( ' ', $child_classes ) ),
	$child_style ? sprintf( ' style="%s"', esc_attr( $child_style ) ) : ''
);

return sprintf(
	'<div %1$s><div %2$s>%3$s</div></div>',
	$wrapper_attributes,
	$child_attributes,
	$content
);
