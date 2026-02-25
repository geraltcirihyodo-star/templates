
		        (function ($) {
		            "use strict";

            $(function () {
                if (!$.fn || !$.fn.owlCarousel) return;

	                $(".carousel_item_1").each(function () {
	                    var $carousel = $(this);
	                    if ($carousel.hasClass("owl-loaded")) return;

                    $carousel.owlCarousel({
                        center: true,
                        items: 1,
                        loop: false,
                        addClassActive: true,
                        margin: 0,
                        autoplay: false,
                        autoplayTimeout: 3000,
                        autoplayHoverPause: true,
                        animateOut: "fadeOut",
                        responsive: {
                            0: { dots: true },
                            991: { dots: true }
                        }
	                    });
	                });

	                $(".carousel_item_centered").each(function () {
	                    var $carousel = $(this);
	                    if ($carousel.hasClass("owl-loaded")) return;

	                    $carousel.owlCarousel({
	                        loop: true,
	                        margin: 5,
	                        nav: true,
	                        dots: false,
	                        center: true,
	                        navText: [
	                            "<i class='bi bi-arrow-left-short'></i>",
	                            "<i class='bi bi-arrow-right-short'></i>"
	                        ],
	                        responsive: {
	                            0: {
	                                items: 1
	                            },
	                            600: {
	                                items: 2
	                            },
	                            1000: {
	                                items: 2
	                            }
	                        }
	                    });
	                });
	            });
	        })(window.jQuery);
	    