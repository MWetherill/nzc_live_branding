// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
import $ from 'jquery'
import * as bootstrap from "bootstrap"
import "@fortawesome/fontawesome-free"

$( document ).on('turbo:load', function() {
  // menu
  $(".menu--open").on("click", function(){
    $(".menu").removeClass("d-none")
  });
  $(".menu--close").on("click", function(){
    $(".menu").addClass("d-none")
  });
  // brand logo in header
  if ($(".page__container").hasClass('nzc_live')) {
    $(".header__logo-brand").addClass("d-none");
  }
})
