// Task 0: Setup
$(document).ready(function() {
    console.log("jQuery is ready!");
    
    // Task 0: Test jQuery
    $('#test-jquery').click(function() {
        alert('jQuery is working!');
    });
    
    // Task 1: Selectors & CSS
    $('#change-text').click(function() {
        $('#demo-paragraph').text('Text changed using jQuery!');
    });
    
    $('#change-html').click(function() {
        $('.demo-class').html('<strong>HTML changed!</strong> <em>This is now bold and italic.</em>');
    });
    
    $('#change-css').click(function() {
        $('div').css({
            'background-color': '#e8f5e8',
            'color': '#2c3e50',
            'padding': '10px',
            'border-radius': '5px'
        });
    });
    
    $('#reset-styles').click(function() {
        $('#demo-paragraph').text('This is a paragraph with ID.');
        $('.demo-class').html('This is a paragraph with class.');
        $('div').css({
            'background-color': '',
            'color': '',
            'padding': '',
            'border-radius': ''
        });
    });
    
    // Task 2: Visibility Methods
    $('#hide-btn').click(function() {
        $('#hide-show-paragraph').hide();
    });
    
    $('#show-btn').click(function() {
        $('#hide-show-paragraph').show();
    });
    
    $('#toggle-btn').click(function() {
        $('#hide-show-paragraph').toggle();
    });
    
    // Task 3: Fade Methods
    $('#fade-out-btn').click(function() {
        $('#fade-image').fadeOut(1000);
    });
    
    $('#fade-in-btn').click(function() {
        $('#fade-image').fadeIn(1000);
    });
    
    $('#fade-toggle-btn').click(function() {
        $('#fade-image').fadeToggle(1000);
    });
    
    // Task 4: Slide Methods
    $('.panel-header').click(function() {
        $('.panel-content').slideToggle(800);
    });
    
    $('#slide-up-btn').click(function() {
        $('.panel-content').slideUp(800);
    });
    
    $('#slide-down-btn').click(function() {
        $('.panel-content').slideDown(800);
    });
    
    $('#slide-toggle-btn').click(function() {
        $('.panel-content').slideToggle(800);
    });
    
    // Task 5: Add & Remove Elements
    $('#add-item-btn').click(function() {
        var newItem = $('#new-item-input').val();
        if (newItem.trim() !== '') {
            $('#dynamic-list').append('<li>' + newItem + '</li>');
            $('#new-item-input').val('');
        }
    });
    
    $('#remove-item-btn').click(function() {
        $('#dynamic-list li:last').remove();
    });
    
    $('#prepend-item-btn').click(function() {
        var newItem = $('#new-item-input').val();
        if (newItem.trim() !== '') {
            $('#dynamic-list').prepend('<li>' + newItem + '</li>');
            $('#new-item-input').val('');
        }
    });
    
    // Task 6: Modifying Attributes
    var imageSources = [
        'https://i.pinimg.com/736x/7e/7d/bb/7e7dbb12b2ddffb2f46a2867537db6db.jpg'
    ];

    var linkUrls = [
        'https://www.google.com',
        'https://www.github.com',
    ];
    var linkTexts = [
        'Visit Google',
        'Visit GitHub',
    ];

    var currentLinkIndex = 0;
    var currentImageIndex = 0;
    
    $('#change-image-btn').click(function() {
        currentImageIndex = (currentImageIndex + 1) % imageSources.length;
        $('#dynamic-image').attr('src', imageSources[currentImageIndex]);
    });
    
    $('#change-link-btn').click(function() {
        currentLinkIndex = (currentLinkIndex + 1) % linkUrls.length;
        $('#dynamic-link').attr('href', linkUrls[currentLinkIndex]).text(linkTexts[currentLinkIndex]);
    });
    
    // Task 7: Form Interaction
    $('#name-input, #email-input').on('input', function() {
        var name = $('#name-input').val() || '-';
        var email = $('#email-input').val() || '-';
        $('#name-display').text(name);
        $('#email-display').text(email);
    });
    
    // Task 8: Basic Animation
    $('#animate-size-btn').click(function() {
        $('#animated-box').animate({
            width: '200px',
            height: '200px'
        }, 1000);
    });
    
    $('#animate-position-btn').click(function() {
        $('#animated-box').animate({
            left: '200px',
            top: '50px'
        }, 1000);
    });
    
    $('#reset-animation-btn').click(function() {
        $('#animated-box').animate({
            width: '100px',
            height: '100px',
            left: '0px',
            top: '0px'
        }, 500);
    });
    
    // Task 9: Sequential Animations
    $('#start-sequence-btn').click(function() {
        var $box = $('#sequential-box');
        $box.animate({left: '200px'}, 1000)
            .animate({top: '100px'}, 1000)
            .animate({width: '50px', height: '50px'}, 1000)
            .animate({left: '0px', top: '0px', width: '100px', height: '100px'}, 1000);
    });
    
    $('#reset-sequence-btn').click(function() {
        $('#sequential-box').css({
            left: '0px',
            top: '0px',
            width: '100px',
            height: '100px'
        });
    });
    
    // Task 10: Combined Animation
    $('#combined-animate-btn').click(function() {
        $('#combined-box').animate({
            opacity: 0.5,
            width: '150px',
            height: '150px',
            left: '100px',
            top: '50px'
        }, 2000);
    });
    
    $('#reset-combined-btn').click(function() {
        $('#combined-box').animate({
            opacity: 1,
            width: '100px',
            height: '100px',
            left: '0px',
            top: '0px'
        }, 1000);
    });
    
    // Task 11: Mini Project - Image Gallery
    $('.thumbnail').click(function() {
        var fullImageSrc = $(this).data('full');
        $('#modal-image').attr('src', fullImageSrc);
        $('#gallery-modal').fadeIn(500);
    });
    
    $('.close-modal').click(function() {
        $('#gallery-modal').fadeOut(500);
    });
    
    $('#gallery-modal').click(function(e) {
        if (e.target === this) { 
            $(this).fadeOut(500);
        } // Close modal when clicking outside the image
    });
    
    $('#fade-gallery-btn').click(function() {
        $('.thumbnail').fadeOut(1000);
    }); // Fade out thumbnails
    
    $('#show-gallery-btn').click(function() {
        $('.thumbnail').fadeIn(1000);
    });// Fade in thumbnails
    
    // Additional interactive features
    $('.thumbnail').hover(
        function() {
            $(this).addClass('fade-in');
        }, // Mouse enter
        function() {
            $(this).removeClass('fade-in');
        }// Mouse leave
    );
    
    // Keyboard navigation for modal
    $(document).keydown(function(e) {
        if (e.keyCode === 27) { // ESC key
            $('#gallery-modal').fadeOut(500);
        } // Close modal on ESC
    });
    
    // Smooth scrolling for better UX
    $('html, body').css('scroll-behavior', 'smooth');
});
