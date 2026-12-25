// Sama monotoninen aikajana kuin pääsäikeessä, myös eri timeOrigin-arvolla.
setInterval(() => {
  self.postMessage(performance.timeOrigin + performance.now());
},250);
