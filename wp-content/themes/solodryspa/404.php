<?php
if (!defined('ABSPATH')) exit; 
get_header();
if ( post_password_required( $post )) {
    echo '<section class="container">';
        echo get_the_password_form();
    echo '</section>';
} else {
    echo '<section class="container solo-section">';
        echo '<h1 class="solo-page-title">Page <span>Not Found</span></h1>';
        echo '<p class="solo-page-subtitle">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>';
        echo '<a href="'.get_home_url().'" class="solo-btn" title="Back to home">Go to homepage</a>';
    echo '</section>';
    if ( ! post_password_required( $post )) {
        while ( have_posts() ){
            the_post();
            //the_content();
            solo_page_content();
        }
    } 
}
get_footer(); ?>