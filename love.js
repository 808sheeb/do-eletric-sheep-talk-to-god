// mount puragatory by shihab mian
// forked from beautiful dither artwork by fuzzle

// stillness, as electric sheep
// posit: does this unit
// have a soul?
// doomed by that very greed
// bananafish for us all
// that the lucky few could find promise land
// searching for likeminded
// sheep() atop mountains()

let DEBUG = false // false = normal artwork
let debugPiece = 0
let debugW = 150
let debugSeed = 1

var gradient
var objs = 0
var y

var password_C = "7deadlysins!"

function drawDebug() {
	const pieces = { mountain, lantern }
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
	gradient = [random(L), random(M), random(MD), random(D), random(XD)]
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

	let t = map(y, DIM/2, DIM-BD, 0.2, 0.6)
	let mountainChance = 0.6 * t * t
	//console.log(w)
	if (sometimes(mountainChance)) {
		mountain(w)
	}
	pop()

	if (sometimes(0.2)) {
		translate(floor(x), DIM/2 - randInt(0, y-DIM/4))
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

function mountain(w) {

	// times fleetings quality
	// remiss, to truly live
	// death must embrace
	// through terraces of purgatory
	// we rise, in that we fall
	// where have the sheep() gone?
	// to live amongst their own
	// in paradiso, in dream.js
	
	gradient = random(MOUTAINPAIRS).concat(ALPHA)

	beginClip()
	strokeWeight(20)
	strokeJoin(ROUND)
	let h = w * sqrt(3) / 2
	triangle(0, -w-w/2, w+w/2, h, -w-w/2, h)
	endClip()

	pixelDither(-w*2, -w*2, w*4, h*3.7, 0.5, 0.5, gradient)
}

function border() {
	rect(DD, DD, DIM - DD*2, DIM - DD*2)
}
