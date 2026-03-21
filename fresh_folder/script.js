$(function () {
  const page = $("body").data("page");

  function clearMarks() {
    $(".highlight, .mark").removeClass("highlight mark");
  }

  function out(id, text) {
    $(id).text(text);
  }

  function initSelectors() {
    $("#sel-element").on("click", function () { clearMarks(); $("p").addClass("highlight"); });
    $("#sel-id").on("click", function () { clearMarks(); $("#special").addClass("highlight"); });
    $("#sel-class").on("click", function () { clearMarks(); $(".group").addClass("highlight"); });
    $("#sel-multi").on("click", function () { clearMarks(); $("p, .boxA").addClass("highlight"); });

    $("#sel-parent-child").on("click", function () { clearMarks(); $("section p").addClass("mark"); });
    $("#sel-direct-child").on("click", function () { clearMarks(); $("#listOne > li").addClass("mark"); });
    $("#sel-adjacent").on("click", function () { clearMarks(); $(".adjacent + .next").addClass("mark"); });
    $("#sel-siblings").on("click", function () { clearMarks(); $(".adjacent ~ .sib").addClass("mark"); });

    $("#sel-first").on("click", function () { clearMarks(); $(".demo p:first").addClass("highlight"); });
    $("#sel-last").on("click", function () { clearMarks(); $(".demo p:last").addClass("highlight"); });
    $("#sel-eq").on("click", function () { clearMarks(); $(".demo p:eq(2)").addClass("highlight"); });
    $("#sel-even-odd").on("click", function () { clearMarks(); $("#listOne li:even").addClass("highlight"); $("#listOne li:odd").addClass("mark"); });
    $("#sel-not").on("click", function () { clearMarks(); $(".demo p:not(.skip)").addClass("highlight"); });

    $("#sel-attr").on("click", function () { clearMarks(); $("[data-role]").addClass("highlight"); });
    $("#sel-attr-value").on("click", function () { clearMarks(); $("[data-role='admin']").addClass("highlight"); });
    $("#sel-attr-start").on("click", function () { clearMarks(); $("[data-code^='city']").addClass("highlight"); });
    $("#sel-attr-end").on("click", function () { clearMarks(); $("[data-code$='fix']").addClass("highlight"); });
    $("#sel-attr-contain").on("click", function () { clearMarks(); $("[data-code*='ityf']").addClass("highlight"); });

    $("#sel-clear").on("click", clearMarks);
  }

  function initAttributes() {
    $("#attr-change-src").on("click", function () {
      $("#cityImg").attr("src", "https://via.placeholder.com/240x120/0a2463/ffffff?text=jQuery+Lab");
      out("#attrOutput", "attr(): src changed");
    });

    $("#attr-set-alt").on("click", function () {
      $("#cityImg").attr("alt", "updated-city-image");
      out("#attrOutput", "attr(): alt set");
    });

    $("#attr-remove-alt").on("click", function () {
      $("#cityImg").removeAttr("alt");
      out("#attrOutput", "removeAttr(): alt removed");
    });

    $("#attr-read-alt").on("click", function () {
      out("#attrOutput", "Current alt: " + ($("#cityImg").attr("alt") || "(missing)"));
    });

    $("#prop-disable").on("click", function () {
      $("#agreeBox").prop("disabled", true);
      out("#attrOutput", "prop(): checkbox disabled");
    });

    $("#prop-enable").on("click", function () {
      $("#agreeBox").prop("disabled", false);
      out("#attrOutput", "prop(): checkbox enabled");
    });

    $("#val-read").on("click", function () {
      out("#attrOutput", "val(): " + $("#nameInput").val());
    });

    $("#val-set").on("click", function () {
      $("#nameInput").val("CityFix User");
      out("#attrOutput", "val(): value set to CityFix User");
    });
  }

  function initEvents() {
    $("#ev-click").click(function () { out("#eventOutput", "click() fired"); });
    $("#ev-dblclick").dblclick(function () { out("#eventOutput", "dblclick() fired"); });

    $("#mouseArea").mouseenter(function () { out("#eventOutput", "mouseenter() fired"); });
    $("#mouseArea").mouseleave(function () { out("#eventOutput", "mouseleave() fired"); });
    $("#mouseArea").hover(
      function () { out("#eventOutput", "hover() in"); },
      function () { out("#eventOutput", "hover() out"); }
    );
    $("#mouseArea").mousedown(function () { out("#eventOutput", "mousedown() fired"); });
    $("#mouseArea").mouseup(function () { out("#eventOutput", "mouseup() fired"); });

    $("#keyInput").keypress(function () { out("#eventOutput", "keypress(): " + $(this).val()); });
    $("#keyInput").keydown(function () { out("#eventOutput", "keydown(): " + $(this).val()); });
    $("#keyInput").keyup(function () { out("#eventOutput", "keyup(): " + $(this).val()); });

    $("#nameField").focus(function () { out("#eventOutput", "focus() on name field"); });
    $("#nameField").blur(function () { out("#eventOutput", "blur() on name field"); });
    $("#deptField").change(function () { out("#eventOutput", "change(): " + $(this).val()); });
    $("#eventForm").submit(function (e) {
      e.preventDefault();
      out("#eventOutput", "submit(): form prevented and handled");
    });

    function onOffHandler() {
      out("#eventOutput", "on(): target clicked");
    }

    $("#bindOn").click(function () {
      $("#onOffTarget").on("click", onOffHandler);
      out("#eventOutput", "on(): handler attached");
    });

    $("#unbindOff").click(function () {
      $("#onOffTarget").off("click", onOffHandler);
      out("#eventOutput", "off(): handler removed");
    });
  }

  function initStyle() {
    $("#st-css").click(function () {
      $("#styleText").css({ color: "#b91c1c", "font-size": "24px" });
      out("#styleOutput", "css() applied");
    });

    $("#st-add").click(function () {
      $("#styleText").addClass("highlight");
      out("#styleOutput", "addClass() applied");
    });

    $("#st-remove").click(function () {
      $("#styleText").removeClass("highlight");
      out("#styleOutput", "removeClass() applied");
    });

    $("#st-toggle").click(function () {
      $("#styleText").toggleClass("theme-dark");
      out("#styleOutput", "toggleClass() applied");
    });

    $("#st-has").click(function () {
      out("#styleOutput", "hasClass('theme-dark'): " + $("#styleText").hasClass("theme-dark"));
    });
  }

  function initTraversing() {
    const $active = $(".activeNode");

    $("#tr-parent").click(function () { clearMarks(); $active.parent().addClass("highlight"); });
    $("#tr-parents").click(function () { clearMarks(); $active.parents().addClass("mark"); });
    $("#tr-parents-until").click(function () { clearMarks(); $active.parentsUntil("#root").addClass("highlight"); });
    $("#tr-children").click(function () { clearMarks(); $("#travList").children().addClass("highlight"); });
    $("#tr-find").click(function () { clearMarks(); $("#root").find(".node").addClass("highlight"); });

    $("#tr-siblings").click(function () { clearMarks(); $active.siblings().addClass("highlight"); });
    $("#tr-next").click(function () { clearMarks(); $active.next().addClass("highlight"); });
    $("#tr-next-all").click(function () { clearMarks(); $active.nextAll().addClass("highlight"); });
    $("#tr-next-until").click(function () { clearMarks(); $active.nextUntil(".park").addClass("highlight"); });
    $("#tr-prev").click(function () { clearMarks(); $active.prev().addClass("highlight"); });
    $("#tr-prev-all").click(function () { clearMarks(); $active.prevAll().addClass("highlight"); });
    $("#tr-prev-until").click(function () { clearMarks(); $active.prevUntil(".road").addClass("highlight"); });

    $("#tr-first").click(function () { clearMarks(); $("#travList .node").first().addClass("highlight"); });
    $("#tr-last").click(function () { clearMarks(); $("#travList .node").last().addClass("highlight"); });
    $("#tr-eq").click(function () { clearMarks(); $("#travList .node").eq(2).addClass("highlight"); });
    $("#tr-filter").click(function () { clearMarks(); $("#travList .node").filter(".road").addClass("highlight"); });
    $("#tr-not").click(function () { clearMarks(); $("#travList .node").not(".road").addClass("highlight"); });
    $("#tr-clear").click(clearMarks);
  }

  function initEffects() {
    const $box = $("#effectBox");

    $("#fx-show").click(function () { $box.show(300); });
    $("#fx-hide").click(function () { $box.hide(300); });
    $("#fx-toggle").click(function () { $box.toggle(300); });

    $("#fx-fade-in").click(function () { $box.fadeIn(300); });
    $("#fx-fade-out").click(function () { $box.fadeOut(300); });
    $("#fx-fade-toggle").click(function () { $box.fadeToggle(300); });
    $("#fx-fade-to").click(function () { $box.fadeTo(300, 0.4); out("#fxOutput", "fadeTo() to opacity 0.4"); });

    $("#fx-slide-down").click(function () { $box.slideDown(300); });
    $("#fx-slide-up").click(function () { $box.slideUp(300); });
    $("#fx-slide-toggle").click(function () { $box.slideToggle(300); });

    $("#fx-animate").click(function () {
      $box.animate({ left: "+=140px", width: "+=20px", height: "+=10px", opacity: 0.7 }, 600)
          .animate({ left: "-=140px", opacity: 1 }, 600);
      out("#fxOutput", "animate() executed");
    });

    $("#fx-stop").click(function () { $box.stop(); out("#fxOutput", "stop() executed"); });
    $("#fx-finish").click(function () { $box.finish(); out("#fxOutput", "finish() executed"); });

    $("#fx-delay").click(function () {
      $box.slideUp(200).delay(500).slideDown(200);
      out("#fxOutput", "delay() used between animations");
    });

    $("#fx-queue").click(function () {
      $box.queue(function (next) {
        $(this).css("background", "#c7f9cc");
        out("#fxOutput", "queue(): first task");
        next();
      }).queue(function (next) {
        $(this).css("background", "#ffe08a");
        out("#fxOutput", "queue(): second task");
        next();
      });
    });

    $("#fx-dequeue").click(function () { $box.dequeue(); out("#fxOutput", "dequeue() executed"); });
    $("#fx-clear-queue").click(function () { $box.clearQueue(); out("#fxOutput", "clearQueue() executed"); });

    $("#fx-reset").click(function () {
      $box.stop(true, true).css({ left: 0, width: "150px", height: "80px", opacity: 1, background: "#ffe08a" }).show();
      out("#fxOutput", "Reset done");
    });
  }

  if (page === "selectors") initSelectors();
  if (page === "attributes") initAttributes();
  if (page === "events") initEvents();
  if (page === "style") initStyle();
  if (page === "traversing") initTraversing();
  if (page === "effects") initEffects();
});
