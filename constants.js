const N = 14
const DIM = 800
const BD = 50
const DD = 52
const MAXW = 150
const MINW = 5
const MINSP = 0.1
const MAXSP = 5
const SUN = 400

const BG = "#E8E0E0"
const BG2 = "#F9F5E0"
const ALPHA = "#FFF0"

const PAL = ["#FB2300", "#FF781E", "#E4EF00", "#80C372",
		     "#1A9D00", "#004930", "#6AB4E1", "#0064FF",
		     "#2600FF", "#261B63", "#551976", "#FF6AFA", 
		     "#6D5604", "#00A48B", "#2A2526"]

const L  = ["#023569"]  
const M  = ["#0064FF"]  
const MD = ["#ffcdbf"]  
const XD  = ["#cfa1c3"]  
const D = ["#ffbff9"]  

const LANTERNPAIRS = [
	["#FFF", "#a3d1ff"]
	
]

const MOUTAINPAIRS = [
	["#FFF", "#b0e7ff"],
	["#FFF", "#ba8fff"] ,
	["#FFF", "#ffd6f3"]
	
]

// My custom noise gradient. Its not very efficient and a WIP
function pixelDither(x, y, w, h, stepH, stepW, pal) {
	x = floor(x)
	y = floor(y)
	push()
	rectMode(CORNER)
	noStroke()
	var l = pal.length - 1
	for (i = 0; i < h; i += stepH) {
		for (j = 0; j < w; j += stepW) {
			var k = floor((i / h) * l)
			if (sometimes((i - (h/l * k))/(h/l))) {
				fill(pal[k + 1])
			} else {
				fill(pal[k])
			}
			rect(x + j, y + i, stepW, stepH)
		}
	}
	pop()
}

function radialDither(x, y, w, h, stepH, stepW, pal) {
    push()
	 rectMode(CORNER)
    noStroke()
    var l = pal.length - 1
    var maxR = dist(0, 0, w/2, h/2)
    for (let i = 0; i < h; i += stepH) {
        for (let j = 0; j < w; j += stepW) {
            var pr = dist(j, i, w/2, h/2) / maxR
            var t = pr * l
            var k = min(floor(t), l - 1)
            var frac = t - k
            fill(sometimes(frac) ? pal[k + 1] : pal[k])
            rect(x + j, y + i, stepW, stepH)
        }
    }
    pop()

}

function rotateAroundPoint(x, y, rot) {
	translate(x, y)
	rotate(rot)
	translate(-x, -y)
}

// function shuffle(array) {
//   for (let i = array.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [array[i], array[j]] = [array[j], array[i]];
//   }
//   return array;
// }

let randInt = (a, b) => (floor(random(a, b)))
let randAng = (n) => (floor(random(n)) * TAU / n)
let maybe = () => (random() < 0.5)
let sometimes = (p) => (random() < p)

function keyPressed() {

	if (DEBUG) {
		if (key >= '1' && key <= '5') debugPiece = Number(key) - 1
		if (keyCode === UP_ARROW) debugW += 10
		if (keyCode === DOWN_ARROW) debugW = max(MINW, debugW - 10)
		if (key === ' ') debugSeed++
		if (key === 's') saveCanvas()
		redraw()
		return
	}
	
	if (key === 's') {
		saveCanvas()
	}
	if (key === 'r') {
		setup()
		draw()
	}
}