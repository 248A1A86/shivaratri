function openEnvelope() {
    document.getElementById("envelope").classList.add("open");
    document.getElementById("openBtn").style.display = "none";
    document.getElementById("closeBtn").style.display = "inline-block";
}

function closeEnvelope() {
    document.getElementById("envelope").classList.remove("open");
    document.getElementById("openBtn").style.display = "inline-block";
    document.getElementById("closeBtn").style.display = "none";
}