let capture;

function setup() {
  createCanvas(windowWidth, windowHeight);
  capture = createCapture(VIDEO);
  capture.hide(); // 隱藏原始 HTML 影片元件
}

function draw() {
  background('#e7c6ff');

  // 計算顯示影像的寬高 (全螢幕的 60%)
  let vWidth = windowWidth * 0.6;
  let vHeight = windowHeight * 0.6;

  // 計算置中位置
  let x = (windowWidth - vWidth) / 2;
  let y = (windowHeight - vHeight) / 2;

  image(capture, x, y, vWidth, vHeight);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
