<?php

add_action( 'wp_enqueue_scripts', 'enqueue_scripts_doli_gdrf_public' );
function enqueue_scripts_doli_gdrf_public() {
	wp_register_script( 'gdrf-public-scripts', plugins_url( 'doliconnect/includes/custom/js/gdrf-public.js'), array( 'jquery' ), '', false );
	$translations = array(
		'gdrf_ajax_url' => esc_url( admin_url( 'admin-ajax.php' ) ),
		'gdrf_success'  => __( 'Your enquiry have been submitted. Check your email to validate your data request.', 'doliconnect'),
		'gdrf_errors'   => __( 'Some errors occurred:', 'doliconnect'),
	);
	wp_localize_script( 'gdrf-public-scripts', 'gdrf_localize', $translations );
}

add_action( 'wp_enqueue_scripts', 'enqueue_scripts_dolidialog' );
function enqueue_scripts_dolidialog() {
	wp_register_script( 'dolidialog', plugins_url( 'doliconnect/includes/custom/js/dolidialog.js'), array( 'jquery' ), '', true );
	$translations = array(
		'dolidialog_ajax_url' => esc_url( admin_url( 'admin-ajax.php' ) ),
		'dolidialog_nonce' => wp_create_nonce( 'dolidialog-nonce'),
	);
	wp_localize_script( 'dolidialog', 'dolidialog_localize', $translations );
}

add_action( 'wp_enqueue_scripts', 'enqueue_scripts_dolidialogaction' );
function enqueue_scripts_dolidialogaction() {
	wp_register_script( 'dolidialogaction', plugins_url( 'doliconnect/includes/custom/js/dolidialogaction.js'), array( 'jquery' ), '', true );
	$translations = array(
		'dolidialogaction_ajax_url' => esc_url( admin_url( 'admin-ajax.php' ) ),
		'dolidialogaction_nonce' => wp_create_nonce( 'dolidialogaction-nonce'),
	);
	wp_localize_script( 'dolidialogaction', 'dolidialogaction_localize', $translations );
}

add_action( 'wp_enqueue_scripts', 'enqueue_scripts_dolicart' );
function enqueue_scripts_dolicart() {
	wp_register_script( 'dolicart', plugins_url( 'doliconnect/includes/custom/js/dolicart.js'), array( 'jquery' ), '', true );
	$translations = array(
		'dolicart_ajax_url' => esc_url( admin_url( 'admin-ajax.php' ) ),
		'dolicart_nonce' => wp_create_nonce( 'dolicart-nonce'),
	);
	wp_localize_script( 'dolicart', 'dolicart_localize', $translations );
}

add_action( 'wp_enqueue_scripts', 'enqueue_scripts_dolipassword' );
function enqueue_scripts_dolipassword() {
	$version = '6.0.0-alpha.2';
	wp_register_script( 'dolipassword', plugins_url( 'doliconnect/includes/custom/js/dolipassword.js'), array(), $version, true );
	$translations = array(
		'bootstrap_url' => esc_url( add_query_arg( 'ver', $version, plugins_url( 'doliconnect/includes/bootstrap/js/bootstrap.bundle.min.js' ) ) ),
		'strength_messages' => array(
			'weak' => __( 'Too weak', 'doliconnect'),
			'fair' => __( 'Could be better', 'doliconnect'),
			'good' => __( 'Good password', 'doliconnect'),
			'strong' => __( 'Excellent!', 'doliconnect'),
		),
	);
	wp_localize_script( 'dolipassword', 'dolipassword_localize', $translations );
}

function doliconnect_enqueues() { 
	$version = '6.0.0-alpha.2';
	wp_register_style( 'bootstrap.min', plugins_url( 'doliconnect/includes/bootstrap/css/bootstrap.min.css' ), array(), $version );
	wp_enqueue_style( 'bootstrap.min');
	wp_enqueue_script_module( 'bootstrap', plugins_url( 'doliconnect/includes/bootstrap/js/bootstrap.bundle.min.js' ), array(), $version );
	wp_enqueue_script( 'jquery-masonry');
	if (!wp_script_is('font-awesome', 'enqueued')){
  		wp_register_script( 'font-awesome', '//use.fontawesome.com/releases/v7.3.1/js/all.js', array(), '7.3.1', true );
		wp_enqueue_script( 'font-awesome');
	}
  	wp_register_style( 'bootstrap-social', plugins_url( 'doliconnect/includes/custom/css/bootstrap-social.css' ), array(), $version );
	wp_enqueue_style( 'bootstrap-social');
  	wp_register_style( 'flag-icons', plugins_url( 'doliconnect/includes/flag-icons/css/flag-icons.css' ), array(), '7.10.0' ); 
	wp_enqueue_style( 'flag-icons');
}

?>