// ===== Pintado Landscape Construction - jQuery scripts =====

$(document).ready(function () {

  // 1. Highlight the current page in the navbar
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  $(".navbar-nav .nav-link").each(function () {
    if ($(this).attr("href") === currentPage) {
      $(this).addClass("active");
    }
  });

  // 2. Back-to-top button: fade in after scrolling, smooth scroll up on click
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $("#backToTop").fadeIn();
    } else {
      $("#backToTop").fadeOut();
    }
  });

  $("#backToTop").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

  // 3. Gallery filter buttons
  $(".filter-btn").click(function () {
    var filter = $(this).data("filter");

    $(".filter-btn").removeClass("btn-success").addClass("btn-outline-success");
    $(this).removeClass("btn-outline-success").addClass("btn-success");

    if (filter === "all") {
      $(".gallery-item").fadeIn(300);
    } else {
      $(".gallery-item").hide();
      $('.gallery-item[data-category="' + filter + '"]').fadeIn(300);
    }
  });

  // 4. Gallery lightbox: open clicked photo in a Bootstrap modal
  $(".gallery-img").click(function () {
    $("#modalImage").attr("src", $(this).attr("src")).attr("alt", $(this).attr("alt"));
    $("#modalTitle").text($(this).attr("alt"));
    new bootstrap.Modal(document.getElementById("imageModal")).show();
  });

  // 5. Animated number counters on the About page
  $(".counter").each(function () {
    var $this = $(this);
    $({ count: 0 }).animate({ count: $this.data("target") }, {
      duration: 2000,
      step: function () {
        $this.text(Math.floor(this.count));
      },
      complete: function () {
        $this.text($this.data("target") + "+");
      }
    });
  });

  // 6. Contact form validation
  $("#contactForm").submit(function (event) {
    event.preventDefault();
    var isValid = true;

    $(this).find("input, select, textarea").each(function () {
      var value = $.trim($(this).val());
      var ok = value !== "";

      if ($(this).attr("type") === "email") {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }

      $(this).toggleClass("is-invalid", !ok).toggleClass("is-valid", ok);
      if (!ok) isValid = false;
    });

    if (isValid) {
      $("#formSuccess").removeClass("d-none").hide().fadeIn();
      this.reset();
      $(this).find(".is-valid").removeClass("is-valid");
    }
  });

});
