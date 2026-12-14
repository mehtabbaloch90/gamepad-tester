(function (root) {
  "use strict";
  var Utils = {
    clamp: function (value, min, max) {
      return Math.max(min, Math.min(max, value));
    },
    number: function (value, digits) {
      return Number(value || 0).toFixed(digits == null ? 2 : digits);
    },
    percent: function (value) {
      return Math.round(this.clamp(value || 0, 0, 1) * 100);
    },
    distance: function (x, y) {
      return Math.sqrt(x * x + y * y);
    },
    buttonName: function (index, mapping) {
      if (mapping !== "standard") return "Button " + index;
      var names = [
        "A / Cross",
        "B / Circle",
        "X / Square",
        "Y / Triangle",
        "LB / L1",
        "RB / R1",
        "LT / L2",
        "RT / R2",
        "View / Share",
        "Menu / Options",
        "L3",
        "R3",
        "D-pad Up",
        "D-pad Down",
        "D-pad Left",
        "D-pad Right",
        "Home",
      ];
      return names[index] || "Button " + index;
    },
  };
  root.GamepadTesterUtils = Utils;
})(window);
