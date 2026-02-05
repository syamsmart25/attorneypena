    document.querySelectorAll(".accordion-section-title").forEach(title => {
            title.addEventListener("click", function (e) {
                e.preventDefault();

                const targetId = this.getAttribute("data-target");
                const targetContent = document.querySelector(targetId);
                const currentItem = this.closest(".faqs");

                // Close others
                document.querySelectorAll(".accordion-section-content").forEach(content => {
                    if (content !== targetContent) {
                        content.style.display = "none";
                        content.classList.remove("open");
                    }
                });

                document.querySelectorAll(".accordion-section-title").forEach(t => {
                    if (t !== this) t.classList.remove("active");
                });

                document.querySelectorAll(".faqs").forEach(item => {
                    if (item !== currentItem) item.classList.remove("active");
                });

                // Toggle current
                if (targetContent.classList.contains("open")) {
                    targetContent.style.display = "none";
                    targetContent.classList.remove("open");
                    this.classList.remove("active");
                    currentItem.classList.remove("active");
                } else {
                    targetContent.style.display = "block";
                    targetContent.classList.add("open");
                    this.classList.add("active");
                    currentItem.classList.add("active");
                }
            });
        });


 
 
     $(document).ready(function () {
    $('.tstmnl-blk').owlCarousel({
      loop: true,
      margin: 60,
      autoplay: true,
      autoplayTimeout: 1000,
      autoplayHoverPause: true,
      nav: true,
      dots: false,
      items: 2,
      navText: [
        '<span class="owl-prev">&#10094;</span>',
        '<span class="owl-next">&#10095;</span>'
      ],
      responsive: {
        0: {
          items: 1,
          margin: 10,
        },
        992: {
          items: 2,
          margin: 20,
        },
        1241: {
          items: 2,
          margin: 40,
        },
        1441: {
          items: 2,
          margin: 60,
        },        

      }
    });
  });

    $(".abt-scroll").click(function() {
$('html, body').animate({
scrollTop: $(".ftr-sec").offset().top + 100
}, 1000);
});

/* Mobile Slider */
jQuery(document).ready(function () {
    mobilesliders();
    jQuery(window).resize(function () { mobilesliders(); });
    function mobilesliders() {
        if (jQuery(window).width() <= 991) {
            jQuery('.prct-blk, .case-list, .choose-list ').addClass('owl-carousel').owlCarousel({
                loop: true,
                autoplay: true,
                autoplayTimeout: 1000,
                autoplayHoverPause: true,
                touchDrag: true,
                mouseDrag: true,
                nav: false,
                dote: true,
                items: 1, 
                autoHeight: true,
            });
        } else {
            jQuery('.dctrs-list, .ps-list').trigger('destroy.owl.carousel').removeClass('owl-carousel');
        }
    }
});     




 
