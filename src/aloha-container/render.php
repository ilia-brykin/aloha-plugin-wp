<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! function_exists( 'aloha_clean_class_token' ) ) {
	function aloha_clean_class_token( $token ) {
		$token = trim( wp_strip_all_tags( (string) $token ) );
		if ( '' === $token ) { return ''; }
		$token = preg_replace( '/[\\x00-\\x1F\\x7F]/u', '', $token );
		return str_replace( array( '"', '\'', '`' ), '', $token );
	}
}

if ( ! function_exists( 'aloha_get_class_list_from_attribute' ) ) {
	function aloha_get_class_list_from_attribute( $raw_classes ) {
		if ( empty( $raw_classes ) ) {
			return array();
		}

		if ( is_array( $raw_classes ) ) {
			$tokens = $raw_classes;
		} else {
			$tokens = preg_split( '/\\s+/', (string) $raw_classes );
			if ( $tokens === false ) {
				$tokens = array();
			}
		}

		$tokens = array_map( 'aloha_clean_class_token', $tokens );
		return array_filter( $tokens );
	}
}

return function( $attributes, $content, $block ) {
	$container_custom_classes = isset( $attributes['containerClass'] ) ? aloha_get_class_list_from_attribute( $attributes['containerClass'] ) : array();
	$container_classes        = array_merge( array( 'a_container' ), $container_custom_classes );
	$container_style          = isset( $attributes['containerStyle'] ) ? trim( wp_strip_all_tags( $attributes['containerStyle'], true ) ) : '';

	$wrapper_attributes = get_block_wrapper_attributes( array_filter( array(
		'class' => implode( ' ', $container_classes ),
		'style' => $container_style,
	) ) );

	$child_custom_classes = isset( $attributes['childClass'] ) ? aloha_get_class_list_from_attribute( $attributes['childClass'] ) : array();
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
};
