/* Utility Functions */
function loadScript(src, options, onloadCallback) {
  const script = document.createElement("script");
  script.src = src;
  if (options)
    Object.keys(options).forEach((key) =>
      script.setAttribute(key, options[key])
    );
  if (onloadCallback) script.onload = onloadCallback;
  document.head.appendChild(script);
}
function loadStylesheet(href, options) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  if (options)
    Object.keys(options).forEach((key) => link.setAttribute(key, options[key]));
  document.head.prepend(link);
}
function matchMediaQuery(breakpointString, parameterCallback) {
  if (window.matchMedia(breakpointString).matches) {
    return parameterCallback();
  }
}
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function isSupportHover() {
  return window.matchMedia("(hover: hover)").matches;
}
function getFluidSize(
  minSize,
  maxSize,
  currentW = window.innerWidth,
  minW = 430,
  maxW = 1440
) {
  if (currentW <= minW) return minSize;
  if (currentW >= maxW) return maxSize;
  const slope = (maxSize - minSize) / (maxW - minW);
  const fluidValue = minSize + (currentW - minW) * slope;
  return fluidValue;
}

window.Webflow ||= [];
window.Webflow.push(function () {
  // Start
  console.log("Webflow Init");

  // Calculate Navbar Height Functions
  const $navbar = $(".navbar");
  if ($navbar.length > 0) {
    $("html").css("--navbar-height", `${$navbar.outerHeight()}px`);
  }

  // Skip Link Functions
  (() => {
    const skipLinks = document.querySelectorAll('[data-target="skip-link"]');
    skipLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const triggerFocus = () => {
            const focusableSelectors =
              'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),details,[tabindex]:not([tabindex="-1"])';
            const focusableElements = Array.from(
              target.querySelectorAll(focusableSelectors)
            ).filter((el) => el.offsetParent !== null);
            if (focusableElements.length > 0) {
              focusableElements[0].focus();
            } else {
              target.setAttribute("tabindex", "-1");
              target.focus();
              target.addEventListener(
                "blur",
                () => {
                  target.removeAttribute("tabindex");
                },
                { once: true }
              );
            }
          };
          let isScrolling;
          let hasScrolled = false;
          const onScroll = () => {
            hasScrolled = true;
            window.clearTimeout(isScrolling);
            isScrolling = setTimeout(() => {
              window.removeEventListener("scroll", onScroll);
              triggerFocus();
            }, 60);
          };
          window.addEventListener("scroll", onScroll, { passive: true });
          setTimeout(() => {
            if (!hasScrolled) {
              window.removeEventListener("scroll", onScroll);
              triggerFocus();
            }
          }, 100);
        }
      });
    });
  })();

  // GSAP Functions
  const $scrambleEffectEls = $("[data-scramble-trigger]");
  if (true) {
    loadScript(
      "/cdn/gsap/3.14.2/gsap.min.js",
      { defer: true, crossorigin: "anonymous" },
      function () {
        loadScript(
          "/cdn/gsap/3.14.2/ScrollTrigger.min.js",
          { defer: true, crossorigin: "anonymous" },
          function () {
            gsap.registerPlugin(ScrollTrigger);

            if (true) {
              loadScript(
                "/cdn/gsap/3.14.2/ScrambleTextPlugin.min.js",
                { defer: true, crossorigin: "anonymous" },
                function () {
                  gsap.registerPlugin(ScrambleTextPlugin);

                  document.fonts.ready.then(() => {
                    if (prefersReducedMotion() || !isSupportHover()) return;
                    $scrambleEffectEls.each(function () {
                      const $eachScrambleEffectEl = $(this);
                      let $eachScrambleEffectTextEl = $eachScrambleEffectEl
                        .find("[data-scramble-target]")
                        .first();

                      if (!$eachScrambleEffectTextEl.length) {
                        const originalText = $eachScrambleEffectEl
                          .text()
                          .trim();
                        $eachScrambleEffectEl.empty(); // Clear the raw text from the button

                        $eachScrambleEffectTextEl = $(
                          "<span data-scramble-target>"
                        ).text(originalText);
                        $eachScrambleEffectEl.append($eachScrambleEffectTextEl);
                      }

                      // $eachScrambleEffectEl.attr(
                      //   "aria-label",
                      //   $eachScrambleEffectTextEl.text().trim()
                      // );
                      $eachScrambleEffectTextEl.attr("aria-hidden", "true");

                      const scrambleTween = gsap.to($eachScrambleEffectTextEl, {
                        paused: true,
                        duration: 0.8,
                        scrambleText: {
                          chars: "021zrotxinsmopsweknm",
                          text: "{original}",
                          speed: 2,
                          delimiter: "",
                        },
                      });

                      $eachScrambleEffectEl.on("pointerenter focusin", () => {
                        scrambleTween.timeScale(1).play();
                      });

                      $eachScrambleEffectEl.on("pointerleave focusout", () => {
                        scrambleTween.timeScale(1.5).reverse();
                      });
                    });
                  });
                }
              );
              console.log("Scramble Text Code Init");
            }

            if (false) {
              loadScript(
                "/cdn/gsap/3.14.2/SplitText.min.js",
                { defer: true, crossorigin: "anonymous" },
                function () {
                  gsap.registerPlugin(SplitText);
                  document.fonts.ready.then(() => {
                    $textRevealEl.each(function () {
                      const $eachTextRevealEl = $(this);
                      SplitText.create($eachTextRevealEl, {
                        type: "chars",
                        tag: "span",
                        smartWrap: true,
                        autoSplit: true,
                        onSplit(self) {
                          return gsap.from(self.chars, {
                            opacity: 0.2,
                            stagger: 0.05,
                            scrollTrigger: {
                              trigger: $eachTextRevealEl,
                              start: "clamp(center bottom)",
                              end: "clamp(top center)",
                              scrub: 1,
                            },
                          });
                        },
                      });
                    });
                  });
                }
              );
              console.log("Reveal Text Code Init");
            }
          }
        );
      }
    );
  }

  // Mobile Navbar Close on Link Click Functions
  const $navbarToggler = $(".navbar_toggler");
  $(".navbar_nav_link").on("click", () => {
    if ($navbarToggler.hasClass("w--open")) {
      $navbarToggler.click();
    }
  });

  // Lazy Load SwiperJS Functions
  function loadSwiperJSFunctions() {
    loadStylesheet(
      "/vendor/jsdelivr/npm/swiper@11/swiper-bundle.min.css",
      { crossorigin: "anonymous", referrerpolicy: "no-referrer" }
    );
    loadScript(
      "/vendor/jsdelivr/npm/swiper@11/swiper-bundle.min.js",
      { defer: true, crossorigin: "anonymous" },
      function () {
        /* Our Team Slider Functions */
        if ($('[data-swiper-slider="team"]').length > 0) {
          new Swiper('[data-swiper-slider="team"]', {
            slidesPerView: "auto",
            spaceBetween: 16,
            freeMode: true,
            grabCursor: true,
            scrollbar: {
              el: ".swiper-scrollbar",
              draggable: true,
            },
          });
          console.log("Our Team Slider Code Init");
        }
        /* Related Case Studies Slider Functions */
        if ($('[data-swiper-slider="related-project"]').length > 0) {
          new Swiper('[data-swiper-slider="related-project"]', {
            slidesPerView: 1,
            autoHeight: true,
            navigation: {
              nextEl: '[data-swiper-navigation-next="related-project"]',
              prevEl: '[data-swiper-navigation-prev="related-project"]',
            },
            breakpoints: {
              768: {
                slidesPerView: 2,
                spaceBetween: 48,
              },
            },
          });
          console.log("Related Case Studies Slider Code Init");
        }
      }
    );
  }
  if ($(".swiper").length > 0) {
    loadSwiperJSFunctions();
  }
  // Remove Empty Elements From Richtext Functions
  if ($(".w-richtext").length > 0) {
    $(
      ".w-richtext > p:is(:first-of-type, :last-of-type), .w-richtext > p:is(:first-of-type, :last-of-type) *"
    ).each(function () {
      if ($(this).text().trim().length < 2) $(this).remove();
    });
  }

  // Checks if the Cal embed placeholder div exists before running the code.
  const $calElement = $("#my-cal-inline-30min");
  if ($calElement.length > 0) {
    (function (C, A, L) {
      let p = function (a, ar) {
        a.q.push(ar);
      };
      let d = C.document;
      C.Cal =
        C.Cal ||
        function () {
          let cal = C.Cal;
          let ar = arguments;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api = function () {
              p(api, arguments);
            };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else p(cal, ar);
            return;
          }
          p(cal, ar);
        };
    })(window, "https://app.cal.com/embed/embed.js", "init");
    Cal("init", "30min", {
      origin: "https://app.cal.com",
    });
    Cal.ns["30min"]("inline", {
      elementOrSelector: $calElement.get(0),
      config: {
        layout: "month_view",
        theme: $calElement.data("theme"),
      },
      calLink: "filllodesign/30min",
    });
    Cal.ns["30min"]("ui", {
      theme: $calElement.data("theme"),
      hideEventTypeDetails: false,
      layout: "month_view",
    });
    console.log("Cal Code Init");
  }

  // Update Current Year Functions
  const $currentYear = $('[data-target="current-year"]');
  if ($currentYear.length > 0) {
    $currentYear.text(new Date().getFullYear().toString());
  }

  // FAQ Card Functions
  const $faqLists = $('[data-faq="list"]');
  if ($faqLists.length > 0) {
    // 1. Initialize: Check if any item in the list is open. If not, open the first one natively.
    $faqLists.each(function () {
      const $cards = $(this).find('details[data-faq="card"]');
      if ($cards.filter("[open]").length === 0) {
        $cards.first().prop("open", true);
      }
    });

    $('[data-faq="toggler"]').on("click", function (e) {
      e.preventDefault(); // Stop native instant snapping

      const $detailsSummary = $(this).closest('[data-faq="card"]');
      const $detailsContent = $detailsSummary.find('[data-faq="body"]');
      const groupName = $detailsSummary.attr("name");
      // Set duration to 0 (instant) if they prefer reduced motion, otherwise use 300ms.
      const animationDuration = prefersReducedMotion() ? 0 : 300;

      if ($detailsSummary.prop("open")) {
        $detailsContent
          .stop(true, true)
          .slideUp(animationDuration, function () {
            $detailsSummary.prop("open", false);
            $detailsContent.css("display", ""); // Clean up inline styles
          });
      } else {
        if (groupName) {
          const $otherOpen = $('details[name="' + groupName + '"][open]');
          $otherOpen.each(function () {
            const $otherDetails = $(this);
            const $otherBody = $otherDetails.find('[data-faq="body"]');
            // Temporarily remove the name attribute to prevent the browser from instantly applying `content-visibility: hidden` to the shadow DOM
            $otherDetails.removeAttr("name");

            $otherBody.stop(true, true).slideUp(animationDuration, function () {
              $otherDetails.prop("open", false);
              $otherDetails.attr("name", groupName); // Restore the group name
              $otherBody.css("display", "");
            });
          });
        }

        // Smoothly open the clicked item
        $detailsSummary.prop("open", true);
        $detailsContent
          .hide()
          .stop(true, true)
          .slideDown(animationDuration, function () {
            $detailsContent.css("display", "");
          });
      }
    });

    console.log("FAQ Code Init");
  }

  const $clipboardElement = $("[data-clipboard-text]");
  if ($clipboardElement.length > 0) {
    loadScript(
      "/vendor/jsdelivr/npm/clipboard@2.0.11/dist/clipboard.min.js",
      { defer: true, crossorigin: "anonymous" },
      function () {
        const swapDuration = 0.5; // Duration of the scramble transitions
        const holdDuration = 0.3; // How long to display the reveal text before reverting (in seconds)
        $clipboardElement.each(function () {
          const currentButton = this;
          const clipboard = new ClipboardJS(currentButton, {
            container: currentButton,
          });

          clipboard.on("success", function (e) {
            const $currentClipboardElement = $(e.trigger);
            const $currentClipboardElementText = $currentClipboardElement.find(
              ".clipboard-button_text"
            );
            const originalText = $currentClipboardElementText.text();
            const revealText =
              $currentClipboardElement.data("reveal-text") || "Copied!";

            // Handle instant text change for users with prefersReducedMotion active
            if (prefersReducedMotion()) {
              // Prevent overlapping triggers if clicked while showing the reveal text
              if ($currentClipboardElementText.data("is-updating")) return;
              $currentClipboardElementText.data("is-updating", true);
              $currentClipboardElementText.text(revealText);
              setTimeout(() => {
                $currentClipboardElementText.text(originalText);
                $currentClipboardElementText.removeData("is-updating");
              }, (swapDuration + holdDuration) * 1000);
              return;
            }

            // Wait for fonts to be ready to avoid text jump issues during scramble animation
            document.fonts.ready.then(() => {
              // Prevent GSAP animation overlap if the user spam-clicks the copy button
              if (gsap.isTweening($currentClipboardElementText)) return;

              const ClipboardJSTimeline = gsap.timeline();

              // 1. Scramble transition to the dynamic Reveal Text
              ClipboardJSTimeline.to($currentClipboardElementText, {
                duration: swapDuration,
                scrambleText: {
                  chars: revealText.trim().split("").at(-1) || "x",
                  text: revealText,
                  speed: 2,
                },
              })
                // 2. Scramble transition back to the Original Label
                .to($currentClipboardElementText, {
                  delay: holdDuration,
                  scrambleText: {
                    chars: originalText.trim().split("").at(-1) || "x",
                    text: originalText,
                  },
                });
            });
          });
        });

        console.log("Copy to Clipboard Code Init");
      }
    );
  }

  // Lazy Load Lenis Smooth Scroll Functions
  if (false) {
    loadScript(
      "/vendor/unpkg/lenis@1.3.11/dist/lenis.min.js",
      { defer: true, crossorigin: "anonymous" },
      function () {
        // Initialize Lenis
        const lenis = new Lenis({
          autoRaf: true,
        });

        if (
          window.gsap !== "undefined" &&
          typeof ScrollTrigger === "function"
        ) {
          lenis.on("scroll", ScrollTrigger.update);
          gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
          });
          gsap.ticker.lagSmoothing(0);
        }
      }
    );
  }

  // End
});
