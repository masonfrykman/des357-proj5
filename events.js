const mark_ignorance = document.getElementById("mark5")
const mark_shock = document.getElementById("mark6")
const mark_isolation = document.getElementById("mark7")
const mark_split = document.getElementById("mark8")

function ignorance(sw) {
    function found() {
        
    }

    function lost() {

    }

    if(sw) {
        found()
    } else {
        lost()
    }
}

function shock(sw) {
    function found() {

    }

    function lost() {

    }

    if(sw) {
        found()
    } else {
        lost()
    }
}

function isolation(sw) {
    function found() {

    }

    function lost() {

    }

    if(sw) {
        found()
    } else {
        lost()
    }
}

function split(sw) {
    function found() {

    }

    function lost() {

    }

    if(sw) {
        found()
    } else {
        lost()
    }
}

mark_ignorance.addEventListener("markerFound", () => ignorance(true))
mark_isolation.addEventListener("markerFound", () => isolation(true))
mark_split.addEventListener("markerFound", () => split(true))
mark_shock.addEventListener("markerFound", () => shock(true))

mark_ignorance.addEventListener("markerLost", () => ignorance(false))
mark_isolation.addEventListener("markerLost", () => isolation(false))
mark_split.addEventListener("markerLost", () => split(false))
mark_shock.addEventListener("markerLost", () => shock(false))