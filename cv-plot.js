// Cyclic voltammogram of a capacitor in series with a resistor,
// at periodic steady state. Current is normalized by C * scan rate.
(function () {
  "use strict";

  var V0 = 0.8; // voltage window, V
  var TAU = 5; // time constant RC, s
  var POINTS = 160;

  // Must match the axes drawn in index.html.
  function x(volts) { return 60 + (volts / V0) * 404; }
  function y(current) { return 156 - current * 125; }

  function forwardCurrent(t, T) {
    return 1 - (2 * Math.exp(-t / TAU)) / (1 + Math.exp(-T / TAU));
  }

  function capacitanceUsed(T) {
    return 1 - ((2 * TAU) / T) * Math.tanh(T / (2 * TAU));
  }

  function sweeps(rate) { // rate in mV/s
    var v = rate / 1000;
    var T = V0 / v;
    var forward = [];
    var reverse = [];
    for (var i = 0; i <= POINTS; i++) {
      // Quadratic spacing puts more points where the current changes fastest.
      var t = T * Math.pow(i / POINTS, 2);
      var current = forwardCurrent(t, T);
      forward.push(x(v * t).toFixed(1) + " " + y(current).toFixed(1));
      reverse.push(x(V0 - v * t).toFixed(1) + " " + y(-current).toFixed(1));
    }
    return {
      forward: "M" + forward.join("L"),
      reverse: "M" + reverse.join("L"),
      used: capacitanceUsed(T)
    };
  }

  if (typeof module !== "undefined") {
    module.exports = { sweeps: sweeps, forwardCurrent: forwardCurrent };
    return;
  }

  var slider = document.getElementById("scan-rate");
  var forwardPath = document.getElementById("cv-forward");
  var reversePath = document.getElementById("cv-reverse");
  var rateText = document.getElementById("scan-rate-value");
  var usedText = document.getElementById("capacitance-used");

  function update() {
    // The slider holds 100 * log10(rate), so equal steps are equal ratios.
    var rate = Number(Math.pow(10, slider.value / 100).toPrecision(2));
    var result = sweeps(rate);
    var percent = Math.round(result.used * 100) + "%";
    forwardPath.setAttribute("d", result.forward);
    reversePath.setAttribute("d", result.reverse);
    rateText.textContent = rate + " mV/s";
    usedText.textContent = percent;
    // Past the default 20 mV/s, the hero shifts from cobalt blue to cobalt pink.
    var pink = Math.max(0, slider.value - 130);
    document.documentElement.style.setProperty("--pink-mix", pink + "%");
    slider.setAttribute("aria-valuetext",
      rate + " millivolts per second, " + percent + " of capacitance used");
  }

  slider.addEventListener("input", update);
  update(); // The browser may restore an earlier slider position.
})();
