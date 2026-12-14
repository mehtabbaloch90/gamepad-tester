(function () {
  var root = document.querySelector("[data-gpt-calibration]");
  if (!root) return;
  var $ = function (selector) {
    return root.querySelector(selector);
  };
  var Utils = window.GamepadTesterUtils;
  var ranges = [];
  var controllerKey = null;
  var host = $("[data-axes]");

  function getControllerKey(pad) {
    return pad.index + ":" + pad.id;
  }
  function reset() {
    ranges = [];
    host.innerHTML =
      '<p class="gpt-note">Move the sticks through their range to collect observations.</p>';
  }
  function draw(pad) {
    if (!pad) return;
    if (ranges.length !== pad.axes.length) {
      reset();
      host.innerHTML = "";
      pad.axes.forEach(function () {
        ranges.push({ min: 1, max: -1, centre: null });
      });
    }
    pad.axes.forEach(function (value, index) {
      var axis = ranges[index];
      axis.min = Math.min(axis.min, value);
      axis.max = Math.max(axis.max, value);
      if (axis.centre === null) axis.centre = value;
      var element = host.children[index];
      if (!element) {
        element = document.createElement("div");
        element.className = "gpt-axis-card";
        host.appendChild(element);
      }
      element.innerHTML =
        "<strong>Axis " +
        index +
        '</strong><div class="gpt-metrics"><div class="gpt-metric"><span>Current</span><b>' +
        Utils.number(value) +
        '</b></div><div class="gpt-metric"><span>Observed min</span><b>' +
        Utils.number(axis.min) +
        '</b></div><div class="gpt-metric"><span>Observed max</span><b>' +
        Utils.number(axis.max) +
        '</b></div><div class="gpt-metric"><span>Centre baseline</span><b>' +
        Utils.number(axis.centre) +
        '</b></div><div class="gpt-metric"><span>Centre offset</span><b>' +
        Utils.number(value - axis.centre) +
        "</b></div></div>";
    });
  }
  var engine = new window.GamepadTesterEngine(function (event) {
    if (event.type !== "frame") return;
    var pad = event.gamepad;
    var status = $("[data-status]");
    status.classList.toggle("is-connected", !!pad);
    status.textContent = pad
      ? "Controller connected"
      : "No controller detected";
    if (!pad) {
      if (controllerKey !== null) reset();
      controllerKey = null;
      return;
    }
    var nextKey = getControllerKey(pad);
    if (nextKey !== controllerKey) {
      reset();
      controllerKey = nextKey;
    }
    draw(pad);
  });
  $("[data-reset]").addEventListener("click", reset);
  engine.start();
})();
