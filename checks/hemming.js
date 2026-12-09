function task(a, b) {
  var distance = 0;
  var total = a.length;
  for (var i = 0; i < total; i++) {
    if (a.charCodeAt(i) !== b.charCodeAt(i)) {
      distance++;
    }
  }
  return { login: 'tsybenovbs', distance: distance };
}