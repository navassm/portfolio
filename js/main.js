	
$(document).ready(function() {
	
	//Sticky
	(function($){
	  $(function(){  
		var scroll = $(document).scrollTop();
		var headerHeight = $('header').outerHeight();
		
		$(window).scroll(function() {
		  var scrolled = $(document).scrollTop();
		  if (scrolled > headerHeight){
			$('header').addClass('off-canvas');
		  } else {
			$('header').removeClass('off-canvas');
		  }

		  if (scrolled > headerHeight + 150){
			$('header').addClass('fixed');
		  } else {
			$('header').removeClass('fixed');
		  }
	
			/*if (scrolled > scroll){
			 $('nav').removeClass('fixed');
			} else {
			$('nav').addClass('fixed');
			} */            
		  scroll = $(document).scrollTop();  
		 });
		   
	   });
	})($);
		
	//scroll
	$('.scroll').click(function (e) {
		e.preventDefault();
		$('html,body').animate({
			scrollTop: $($(this).attr('href')).offset().top
		}, 500);
	});
	
	//parallax
	$('.parallax-window').parallax();
	
	//Animate

	function initReveal(){
		ScrollReveal().reveal('.header-text', {duration: 1000, distance: '50px' });
		ScrollReveal().reveal('.about_svg_box, .abot-cont h3, .abot-cont p, .anout_section_btn a', {duration: 1000, distance: '100px', interval: 100 });
		ScrollReveal().reveal('.yeaar, .description h4, .description p', { duration: 1000, distance: '75px', interval: 100 });
		ScrollReveal().reveal('ul.service-list > li, ul.projectlist > li', {duration: 1000, distance: '100px', interval: 200});
		ScrollReveal().reveal('.contact-form .input-field', {duration: 1000, distance: '50px', interval: 200});
		ScrollReveal().reveal('.contact-form .btnsect', {duration: 2000, distance: '100px', interval: 400});
	}
	initReveal();
	
	
	//tilt
	const tilt = $('.js-tilt').tilt()
	tilt.on('change', function(e, transforms){});

	var targetOffset = $("#myskills").offset().top-300;

	var $w = $(window).scroll(function(){
		if ( $w.scrollTop() > targetOffset ) {   
			$('.progress .progress-bar').css("width",
			function() {
				return $(this).attr("aria-valuenow") + "%";
					}
			)
		}
	});

	$('.projectlist li').click(function(){
		$('.profile-popup-wrap').addClass('active');
		$('body').addClass('popup-active');
		return false;
	});
	$('.close-profile-popup').click(function(){
		$(this).parent('.profile-popup-wrap').removeClass('active');
		$('body').removeClass('popup-active');
		return false;
	});

	$(".slider-content").mCustomScrollbar({
		theme:"rounded-dark"
	});

	$(".slider-wrap").owlCarousel({
		items : 1, 
		nav: true,
		navigation : true,
	});

	

	
	
	
});

/*$(window).load(function() {
	
});*/
