// eternal inferno by shihab mian
// forked from beautiful dither artwork by fuzzle

// clarity, visible throughout
// indulgent violence in desire
// enough to gorge on for-
// eternity, on and on
// as you walk
// without end, missing start
// climbing out of the depths
// into purgatorio, commit forward
// love.js as root of all

let DEBUG = false // false = normal artwork
let debugPiece = 0
let debugW = 150
let debugSeed = 1

var gradient
var objs = 0
var y

var password_A = "guttony454"
var password_B = "lust000"

function drawDebug() {
	const pieces = { sheep, decor, building, tower, lantern }
	const names = Object.keys(pieces)
	const name = names[debugPiece]

	background(BG)
	randomSeed(debugSeed)   // same colors and variant until you reroll

	push()
	translate(DIM/2, DIM*0.75)
	push()
	pieces[name](debugW)
	pop()

	// guides, drawn on top
	noFill()
	stroke(0, 80)
	line(-DIM/2, 0, DIM/2, 0)            // origin height
	line(0, -DIM, 0, DIM)                // origin center
	rect(-debugW/2, -debugW/2, debugW, debugW)  // w × w reference
	pop()

	noStroke()
	fill(0)
	text(`${name}  w=${debugW}  seed=${debugSeed}`, 10, 20)
	text("1-5: piece   arrows: size   space: reroll", 10, 36)
}

function setup() {
	createCanvas(DIM, DIM)

	if (DEBUG) {
		noLoop()
		return
	}
	
	background(BG)
	gradient = [random(L), random(M), random(MD), random(D), random(XD), random(D), random(MD), random(M), random(L)]
	pixelDither(BD, BD, DIM - BD*2, DIM - BD*2, 0.5, 1, gradient)
	y = DIM/2
	clip(border)

}

function draw() {
	if (DEBUG) return drawDebug()
	push()
	objs++
	var x = randInt(BD, DIM - BD)
	translate(floor(x), floor(y))
	w = floor(map(y, DIM/2, DIM, MINW, MAXW))
	//console.log(w)
	if (sometimes(0.2)) {
		decor(w)
	}
	pop()

	if (sometimes(0.2)) {
		translate(floor(x), DIM/2 - randInt(0, y-DIM/2))
		lantern(w)
	}

	y += (w * w) / 1000
	if (y > DIM - BD) noLoop()
}

function lantern(w) {
	push()
	gradient = random(LANTERNPAIRS).concat(BG)
	beginClip()
	circle(0, 0, w/4)
	endClip()
	radialDither(-w/4, -w/4, w/2, w/2, 0.5, 0.5, gradient)
	pop()
}

function decor(w) {
	gradient = [random(L), random(M), random(D), ALPHA]
	beginClip()
	if (maybe()) {
		ellipse(0, w/4, w/6, w/2)
		ellipse(-w/3, w/4, w/6, w/2)
		ellipse(w/3, w/4, w/6, w/2)
		ellipse(-w/6, w/4, w/6, w/2)
		ellipse(w/6, w/4, w/6, w/2)
	} else {
		rect(-w/3, 0, w/6, w/2)
		rect(w/3, 0, w/6, w/2)
		rect(0, 0, w/6, w/2)
		rect(-w/3, w/7, w, w/8)
	}
	endClip()
	pixelDither(-w/2, 0, w, w/2, 0.5, 0.5, gradient)
}


function border() {
	rect(DD, DD, DIM - DD*2, DIM - DD*2)
}
