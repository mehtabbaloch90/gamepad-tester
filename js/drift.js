(function () {
  "use strict";
  var root = document.querySelector("[data-gpt-drift]");
  if (!root) return;
  var $ = function (selector) {
    return root.querySelector(selector);
  };
  var Utils = window.GamepadTesterUtils;
  var deadzone = $("[data-deadzone]");
  var maxRadius = 0;
  var controllerKey = null;
  var samples = {
    left: new Array(16).fill(null),
    right: new Array(16).fill(null),
  };

  function getControllerKey(pad) {
    return pad.index + ":" + pad.id;
  }
  function clearSession() {
    maxRadius = 0;
    samples.left.fill(null);
    samples.right.fill(null);
    $("[data-left-drift]").textContent = "—";
    $("[data-right-drift]").textContent = "—";
    $("[data-radius]").textContent = "—";
    $("[data-circularity]").textContent = "Collecting";
    ["left", "right"].forEach(function (key) {
      $('[data-dot="' + key + '"]').style.transform = "translate(0,0)";
      $("[data-" + key + "]").textContent = "Waiting for input";
    });
  }
  function circularity(key) {
    var filled = samples[key].filter(function (value) {
      return value !== null;
    });
    if (filled.length < 8) return "Collecting";
    var minimum = Math.min.apply(null, filled);
    var maximum = Math.max.apply(null, filled);
    return maximum ? ((minimum / maximum) * 100).toFixed(0) + "%" : "0%";
  }
  function renderStick(pad, axisX, axisY, key) {
    var x = pad.axes[axisX] || 0;
    var y = pad.axes[axisY] || 0;
    var distance = Utils.distance(x, y);
    var limit = Number(deadzone.value) / 100;
    var angle = Math.atan2(y, x);
    var bin = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * 16) % 16;
    $('[data-dot="' + key + '"]').style.transform =
      "translate(" + x * 70 + "px," + y * 70 + "px)";
    $("[data-" + key + "]").textContent =
      "X " +
      Utils.number(x) +
      " · Y " +
      Utils.number(y) +
      " · " +
      (distance <= limit ? "inside" : "outside") +
      " deadzone";
    $("[data-" + key + "-drift]").textContent =
      (distance * 100).toFixed(1) + "%";
    maxRadius = Math.max(maxRadius, distance);
    if (distance > limit)
      samples[key][bin] = Math.max(samples[key][bin] || 0, distance);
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
      if (controllerKey !== null) clearSession();
      controllerKey = null;
      return;
    }
    var nextKey = getControllerKey(pad);
    if (nextKey !== controllerKey) {
      clearSession();
      controllerKey = nextKey;
    }
    renderStick(pad, 0, 1, "left");
    renderStick(pad, 2, 3, "right");
    $("[data-radius]").textContent = (maxRadius * 100).toFixed(1) + "%";
    $("[data-circularity]").textContent =
      "L " + circularity("left") + " · R " + circularity("right");
  });
  deadzone.addEventListener("input", function () {
    $("[data-dz]").textContent = this.value + "%";
  });
  $("[data-reset]").addEventListener("click", clearSession);
  engine.start();
})();
