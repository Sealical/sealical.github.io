/* Shared behaviour for the homepage and project pages.
   Everything here is an enhancement. The pages read fine without it. */
(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touchOnly = window.matchMedia && window.matchMedia("(hover: none)").matches;

  function play(video) {
    var started = video.play();
    if (started && started.catch) {
      started.catch(function () {});
    }
  }

  /* Copy a BibTeX entry: <button class="copy" data-copy="id-of-pre">. */
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var source = document.getElementById(button.getAttribute("data-copy"));
      if (!source || !navigator.clipboard) {
        return;
      }
      navigator.clipboard.writeText(source.textContent.trim()).then(function () {
        var label = button.textContent;
        button.textContent = "Copied";
        setTimeout(function () {
          button.textContent = label;
        }, 1500);
      });
    });
  });

  /* Publication thumbnails: the clip plays while the pointer or focus is on it. */
  var thumbs = [];
  document.querySelectorAll(".thumb video").forEach(function (video) {
    var box = video.closest(".thumb");
    thumbs.push(box);

    box.start = function () {
      if (reduceMotion) {
        return;
      }
      box.classList.add("playing");
      play(video);
    };
    box.stop = function () {
      box.classList.remove("playing");
      video.pause();
    };

    box.addEventListener("mouseenter", box.start);
    box.addEventListener("mouseleave", box.stop);
    box.addEventListener("focus", box.start);
    box.addEventListener("blur", box.stop);
  });

  if (!("IntersectionObserver" in window) || reduceMotion) {
    return;
  }

  /* Phones have no hover, so a thumbnail clip plays while it is fully on screen. */
  if (touchOnly && thumbs.length) {
    var thumbObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.start();
          } else {
            entry.target.stop();
          }
        });
      },
      { threshold: 0.95 }
    );
    thumbs.forEach(function (box) {
      thumbObserver.observe(box);
    });
  }

  /* Result clips marked data-inview loop silently while they are visible.
     Without this script they keep their native controls instead. */
  var clips = document.querySelectorAll("video[data-inview]");
  if (clips.length) {
    var clipObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            play(entry.target);
          } else {
            entry.target.pause();
          }
        });
      },
      { threshold: 0.35 }
    );
    clips.forEach(function (video) {
      video.removeAttribute("controls");
      video.muted = true;
      video.loop = true;
      clipObserver.observe(video);
    });
  }
})();
