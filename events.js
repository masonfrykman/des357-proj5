const mark_ignorance = document.getElementById("mark5")
const mark_shock = document.getElementById("mark6")
const mark_isolation = document.getElementById("mark7")
const mark_split = document.getElementById("mark8")

const synth = new Tone.Synth().toDestination()

const presenting = new Map();
presenting.set("ignorance", 0)
presenting.set("shock", 0)
presenting.set("isolation", 0)
presenting.set("split", 0)

function pr_inc(name) {
    presenting.set(name, presenting.get(name) + 1)
}

function pr_dec(name) {
    presenting.set(name, presenting.get(name) > 0 ? presenting.get(name) - 1 : 0)
}

function ignorance(sw) {
    function found() {
        pr_inc("ignorance")
    }

    function lost() {
        pr_dec("ignorance")
    }

    if(sw) {
        found()
    } else {
        lost()
    }
}

function shock(sw) {
    function found() {
        pr_inc("shock")
    }

    function lost() {
        pr_dec("shock")
    }

    if(sw) {
        found()
    } else {
        lost()
    }
}

function isolation(sw) {
    function found() {
        pr_inc("isolation")
    }

    function lost() {
        pr_dec("isolation")
    }

    if(sw) {
        found()
    } else {
        lost()
    }
}

function split(sw) {
    function found() {
        pr_inc("split")
    }

    function lost() {
        pr_dec("split")
    }

    if(sw) {
        found()
    } else {
        lost()
    }
}

function runOnce() {
    function isolation() {
        let synth = new Tone.FMSynth().toDestination()
        let now = Tone.now()

        let filter = new Tone.Filter("G5").toDestination()
        synth.fan(filter)

        synth.triggerAttack("C3", now)
        synth.triggerAttack("C4", now + 2)
        synth.triggerRelease(now + 4)
    }

    function ignorance() {

    }

    function shock() {
        
    }

    function split() {

    }

    // get presenting values from map
    let c_iso = presenting.get("isolation")
    let c_ign = presenting.get("ignorance")
    let c_sho = presenting.get("shock")
    let c_split = presenting.get("split")

    var c_max = Math.max(c_iso, c_ign, c_sho, c_split)

    // run their sound staggered for each presenting
    for(var i = 0; i < c_max; i++) {
        if(i < c_iso) {
            isolation()
        }
        if(i < c_ign) {
            ignorance()
        }
        if(i < c_sho) {
            shock()
        }
        if(i < c_split) {
            split()
        }
    }
}

function dbg_trigger() {
    let c_iso = presenting.get("isolation")
    let c_ign = presenting.get("ignorance")
    let c_sho = presenting.get("shock")
    let c_split = presenting.get("split")

    presenting.set("isolation", 1)
    presenting.set("ignorance", 1)
    presenting.set("shock", 1)
    presenting.set("split", 1)

    runOnce()

    presenting.set("isolation", c_iso)
    presenting.set("ignorance", c_ign)
    presenting.set("shock", c_sho)
    presenting.set("split", c_split)
}

function runLoop() {
    setInterval(runOnce, 5000)
}

mark_ignorance.addEventListener("markerFound", () => ignorance(true))
mark_isolation.addEventListener("markerFound", () => isolation(true))
mark_split.addEventListener("markerFound", () => split(true))
mark_shock.addEventListener("markerFound", () => shock(true))

mark_ignorance.addEventListener("markerLost", () => ignorance(false))
mark_isolation.addEventListener("markerLost", () => isolation(false))
mark_split.addEventListener("markerLost", () => split(false))
mark_shock.addEventListener("markerLost", () => shock(false))

var audioActive = false

function activate_tone() {
    Tone.start().then(() => {
        audioActive = true
        document.getElementById("activateBtn").remove()
    })
}