// 과제 4. 자신의 추상화에 시간에 따른 움직임 넣기

function setup() {
  createCanvas(600, 400);
  
  // 시간에 따른 색상, 특히 색조 변화를 위해 색조 변화에 용이한 컬러 모드로 전환
  colorMode(HSB, 360, 100, 100, 100);
}

function draw() {
  
  // frameCount: 스케치가 시작된 이후 그려진 프레임의 수
  // sin()에 frameCount * 0.02를 넣어 변수 wave를 만든다
  // 변수 wave를 좌표 값에 추가하여 시간에 따른 움직임을 줄 수 있다.
  let wave = sin(frameCount * 0.02);

  // 배경
  background(240, 80, 12);
  noStroke();
  let colorB = 240;
  push();
  colorB += wave * 40;
  fill(colorB, 85, 10);
  rect(0, 0, 600, 80);
  fill(colorB, 80, 27);
  rect(0, 80, 600, 80);
  fill(colorB, 50, 47);
  rect(0, 160, 600, 80);
  fill(colorB, 47, 67);
  rect(0, 240, 600, 80);
  fill(colorB, 41, 86);
  rect(0, 320, 600, 80);
  pop();

  // 파란 원
  fill(215 + wave * 30, 60, 80, 47);
  circle(150, 200, 250 + wave * 20);

  // 빨간 원
  fill(355 + wave * 50, 60, 80, 47);
  circle(450, 200, 250 + wave * 20);

  // 중앙 사각형 -> wave와 rectY로 시간에 따른 움직임 표현
  let rectY = 120 + wave * 15;
  fill(45 + wave * 5, 80, 95);
  rect(250, rectY, 100, 160);

  // 삼각형 2개 -> wave와 rectY로 시간에 따른 움직임 표현
  fill(150 + wave * 30, 70, 100);
  triangle(250, rectY, 300, rectY - 80, 350, rectY);
  fill(wave * 30, 60, 100);
  triangle(250, rectY + 160, 300, rectY + 240, 350, rectY + 160);

  // 보라 사각형 -> push(), pop()으로 모든 좌표에 wave 변수를 추가하는 수고를 덜음
  push();
  translate(0, wave * 8)
  fill(280 + wave * 15, 60, 100, 59);
  quad(100, 50, 180, 80, 150, 160, 70, 130);
  fill(280 + wave * 15, 60, 100, 20);
  quad(110, 60, 190, 90, 160, 170, 80, 140);
  pop();
  
  // 파란 사각형
  push();
  translate(wave * 5, wave * 15)
  fill(195 + wave * 10, 60, 100, 78);
  quad(500, 250, 580, 280, 550, 360, 470, 330);
  fill(195 + wave * 10, 60, 100, 20);
  quad(490, 240, 570, 270, 540, 350, 460, 320);
  pop();

  // 노란 반원 선
  noFill();
  stroke(45 + wave * 10, 80, 95);
  strokeWeight(5);
  arc(300, 200, 200 - wave * 50, 200 - wave * 50, 0, PI);

  // 파란 반원 선
  stroke(195 + wave * 15, 80, 100);
  arc(300, 200, 200 + wave * 50, 200 + wave * 50, PI, TWO_PI);
}

function keyPressed() {
  if (key === "s") {
    saveGif("20261549 박소이", 10);
  }
}