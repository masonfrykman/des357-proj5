const mark_ignorance = document.getElementById("mark5")
const mark_shock = document.getElementById("mark6")
const mark_isolation = document.getElementById("mark7")
const mark_split = document.getElementById("mark8")

const presenting = new Map();
presenting.set("ignorance", 0)
presenting.set("shock", 0)
presenting.set("isolation", 0)
presenting.set("split", 0)

function pr_inc(name) {
    presenting.set(name, presenting.get(name) + 1)
}

function pr_dec(name) {
    presenting.set(name, presenting.get(name) > 0 ? presenting.get(name) - 1 : 0) // floor it
}

// MARK: event handlers

// handles marker lost & found events emitted from AR.js
// updates counters in the presenting map.
// counters are then used to call the respective audio production functions


function ignorance(sw) {
    function found() {
        console.log("HEY")
        pr_inc("ignorance")
    }

    function lost() {
        console.log("BYE")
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

// runs one cycle of audio output depending on the icons presented to the screen
function runOnce() {

    // MARK: audio production fns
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
        var cutoff = new Tone.Filter({
          type: "lowpass",
          frequency: 900,
          rolloff: -24,
          Q: 4
        }).toDestination();
        var wah = new Tone.AutoWah(50, 5, -30).connect(cutoff)
        var reverb = new Tone.Reverb(3).connect(wah)
        var isynth = new Tone.Synth().connect(reverb)

        isynth.triggerAttackRelease("C3", "1", Tone.now())
        isynth.triggerAttackRelease("D3", "1", Tone.now() + 1)
        isynth.triggerAttackRelease("G3", "1", Tone.now() + 2)
        isynth.triggerAttackRelease("E3", "1", Tone.now() + 3)
    }

    function shock() {
        //var sf = new Tone.Filter("D1").toDestination()
        //let now = Tone.now()

        //var synthA = new Tone.FMSynth().connect(sf)

        //synthA.triggerAttack("E4", "+1")
        //synthA.triggerRelease("+4")

        var reverb = new Tone.Reverb(3).toDestination()
        var wah = new Tone.AutoWah(50, 5, -30).connect(reverb)
        var isynth = new Tone.Synth().connect(reverb)
        var dsynth = new Tone.Synth().connect(wah)
        
        dsynth.triggerAttackRelease("C4", "1")
        isynth.triggerAttackRelease("C7", "3", Tone.now() + 1)
    }

    function split() {
        var wah = new Tone.AutoWah(50, 5, -30).toDestination()
        var vib = new Tone.Vibrato(80, 0.7).connect(wah)
        var synth = new Tone.Synth().connect(vib)

        synth.triggerAttackRelease("C2", "4")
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
    setInterval(runOnce, 4200)
}

// attaches marker found & lost event handlers
// MARK: DOM handling
mark_ignorance.addEventListener("markerFound", () => ignorance(true))
mark_isolation.addEventListener("markerFound", () => isolation(true))
mark_split.addEventListener("markerFound", () => split(true))
mark_shock.addEventListener("markerFound", () => shock(true))

mark_ignorance.addEventListener("markerLost", () => ignorance(false))
mark_isolation.addEventListener("markerLost", () => isolation(false))
mark_split.addEventListener("markerLost", () => split(false))
mark_shock.addEventListener("markerLost", () => shock(false))

function activate_tone() {
    Tone.start().then(() => {
        document.getElementById("activateBtn").remove()
        runLoop()
        console.log("Successfully enabled audio!")
    }).catch((reason) => {
        console.error("Failed to enable audio!")
        console.error(reason)
        window.alert("Failed to enable audio! Please try again.")
    })
}