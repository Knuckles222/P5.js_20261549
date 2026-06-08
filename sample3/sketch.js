// 과제 3. 자신의 캐리커쳐에 움직임을 부여하기

/*********************************************
1. mouse:
	- 마우스를 양 옆으로 드래그 시 얼굴이 드래그 방향으로 기울어짐
	- 마우스 포인터 이동 시 눈동자가 마우스를 따라 움직임
2. keyboard:
	- 'b' 키를 누르면 홍조가 나타남
    - 'g' 키를 누르면 안경이 사라짐
	- 's' 키를 누르면 10초 길이의 GIF로 저장됨
***********************************************/

let angle = 0;             // 기울기 변수
let showGlasses = true;    // 안경 인터랙션 변수
let showBlush = false;     // 홍조 인터랙션 함수

function setup() {
  createCanvas(600, 400);
}

function draw() { 
  background("#FFCCCC");
  noStroke();
  fill("#FFC0C0");
  ellipse(300, 400, 700, 700);
  fill("#FFB2B2");
  ellipse(300, 400, 600, 600);
  fill("#FFA0A0");
  ellipse(300, 400, 500, 500);
  strokeJoin(ROUND)             // 선을 둥글게해주는 함수
  
  fill(0);
  // text("X: " + mouseX + "     Y: " + mouseY, 10, 20);
  
  // 마우스 드래그에 따른 기울기 계산
  // map(): 마우스와 중앙의 거리를 각도로 변환
  // lerp(): 부드럽게 각도 변환
  if (mouseIsPressed) {
    let targetAngle = map(mouseX, 0, width, -0.05, 0.05);
    angle = lerp(angle, targetAngle, 0.1);
  } else {
    angle = lerp(angle, 0, 0.1);
  }
  
  // push(), pop()으로 각도를 바꿀 얼굴, 머리카락 부분만 감쌈
  // translate() -> rotate() -> translate()
  // 각도 변환 중심점으로 이동 -> 각도 변환 -> 다시 원점으로 되돌려 놓음
  // '다시 원점으로 되돌려 놓음': 기존 그림을 원점 기준으로 그렸기 때문에 필요
  push();
  translate(300, 300); // 얼굴의 중심점을 목에 고정
  rotate(angle);
  translate(-300, -300);
  
  // 머리카락(후)
  quad(306, 270, 354, 321, 374, 315, 405, 230);
  quad(354, 321, 374, 315, 383, 355, 350, 347);
  pop();
  
  // 목
  stroke("#F2DABA");
  strokeWeight(80);
  line(300, 180, 300, 350);
  
  push();
  translate(300, 300); // 얼굴의 중심점을 목에 고정
  rotate(angle);
  translate(-300, -300);
  
  // 얼굴
  stroke("#FFEED7");
  strokeWeight(200);
  line(300, 150, 300, 200);
  
  // 눈썹
  stroke("#333333");
  strokeWeight(6);
  line(315, 135, 377, 135);
  line(285, 135, 223, 135);
  
  // 입
  noFill();
  stroke("#B26666");
  arc(300, 245, 40, 40, 0, PI);
  
  // 눈
  // constrain(): 눈동자가 흰자를 벗어나는 것을 방지
  // map(): 마우스와 중앙의 거리를 눈동자와 중앙의 거리로 변환
  let mX = map(constrain(mouseX, 0, 600), 0, width, -5, 5);
  let mY = map(constrain(mouseY, 0, 400), 0, height, -5, 5);
  
  stroke("#808080");
  strokeWeight(4);
  fill(250);
  ellipse(255, 173, 50, 50);
  ellipse(345, 173, 50, 50);
  line(357, 197, 361, 202);
  line(366, 189, 372, 192);
  line(243, 197, 239, 202);
  line(234, 189, 228, 192);
  stroke("#333333");
  strokeWeight(25);
  point(255 + mX, 173 + mY);
  point(345 + mX, 173 + mY);
  
  // 머리카락(전)
  strokeWeight(5);
  fill("#404040");
  beginShape();
  vertex(300, 67);
  vertex(260, 143);
  vertex(208, 200);
  vertex(208, 320);
  vertex(181, 236);
  vertex(181, 118);
  vertex(200, 64);
  vertex(300, 27);
  vertex(400, 64);
  vertex(419, 118);
  vertex(419, 236);
  vertex(392, 320);
  vertex(392, 200);
  vertex(340, 95);
  vertex(300, 67);
  endShape();
  
  if (showBlush){
    noStroke();
    fill("#F88C8C7C");
    ellipse(223, 213, 50, 20);
    ellipse(377, 213, 50, 20);
    }
  
  pop();
  
  // 옷
  noStroke();
  fill("#202020");
  quad(255, 330, 190, 367, 180, 400, 325, 400);
  quad(345, 330, 410, 367, 420, 400, 275, 400);
  fill("#404040");
  triangle(260, 320, 225, 340, 264, 344);
  triangle(340, 320, 375, 340, 336, 344);
  triangle(261, 332, 233, 372, 306, 377);
  triangle(339, 332, 367, 372, 294, 377);
  
  push();
  translate(300, 300); // 얼굴의 중심점을 목에 고정
  rotate(angle);
  translate(-300, -300);
  
  if (showGlasses){
    // 안경
    noFill();
    stroke(0);
    strokeWeight(4);
    quad(309, 144, 318, 205, 377, 205, 386, 144);
    quad(291, 144, 282, 205, 223, 205, 214, 144);
    strokeWeight(7);
    line(386, 144, 214, 144);
    pop();
  }
  
}

function keyPressed() {
  if (key === "b"){
    showBlush = !showBlush
  }
  if (key === "g"){
    showGlasses = !showGlasses
  }
  if (key === "s") {
    saveGif("20261549 박소이", 10);
  }
}