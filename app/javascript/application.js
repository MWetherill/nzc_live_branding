// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
import * as bootstrap from "bootstrap"
import $ from 'jquery'
import "@fortawesome/fontawesome-free"

$( document ).on("ready turbo:load", function() {

  if ($(window).width() <= 768) {

    $(".df-dashboard-grid").css("height", "unset");
    $(".df-dashboard-card-image").css("height", "300px");

    var card_height = $(".df-dashboard-card").height();

    $(".df-dashboard-card-widget").css("height", card_height + "px");
    $(".df-dashboard-card-small").css("height", card_height + "px");
    $(".df-dashboard-card-small-image").css("height", "300px");

  } else {

    var header_height = $(".df-header").height();
    
    $(".df-dashboard-grid").css("height", "calc(100vh - " + header_height + "px - 72px)");

    var grid_height = $(".df-dashboard-grid").height();

    $(".df-dashboard-card-image").css("height", "calc("  + grid_height + "px - 106px)");
    $(".df-dashboard-card-widget").css("height", "calc(("  + grid_height + "px - 8px) / 2)");
    $(".df-dashboard-card-small").css("height", "calc(("  + grid_height + "px - 8px) / 2)");

    var card_small_height = $(".df-dashboard-card-small").height();

    $(".df-dashboard-card-small-image").css("height", "calc("  + card_small_height + "px - 106px)");
    
  }

});