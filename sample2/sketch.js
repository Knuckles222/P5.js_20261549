// 과제 2. 자신의 캐리커쳐 그리기 (정적)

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
  strokeJoin(ROUND)

  fill(0);

  // 머리카락(후)
  quad(306, 270, 354, 321, 374, 315, 405, 230);
  quad(354, 321, 374, 315, 383, 355, 350, 347);

  // 목
  stroke("#F2DABA");
  strokeWeight(80);
  line(300, 180, 300, 350);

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
  point(255, 173);
  point(345, 173);
  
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
  
  // 안경
  noFill();
  stroke(0);
  strokeWeight(4);
  quad(309, 144, 318, 205, 377, 205, 386, 144);
  quad(291, 144, 282, 205, 223, 205, 214, 144);
  strokeWeight(7);
  line(386, 144, 214, 144);
}
