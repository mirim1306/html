//작성자 : 1306 김태환
// 각 모달 열기
document.getElementById("loginBtn").onclick = function() {
    document.getElementById("loginModal").style.display = "block";
}
document.getElementById("signupBtn").onclick = function() {
    document.getElementById("signupModal").style.display = "block";
}
document.getElementById("hospitalBtn").onclick = function() {
    document.getElementById("hospitalModal").style.display = "block";
}
document.getElementById("pharmacyBtn").onclick = function() {
    document.getElementById("pharmacyModal").style.display = "block";
}
document.getElementById("funeralBtn").onclick = function() {
    document.getElementById("funeralModal").style.display = "block";
}
document.getElementById("mypageBtn").onclick = function() {
    document.getElementById("mypageModal").style.display = "block";
}
// 각 모달 닫기
document.getElementById("closeLogin").onclick = function() {
    document.getElementById("loginModal").style.display = "none";
}
document.getElementById("closeSignup").onclick = function() {
    document.getElementById("signupModal").style.display = "none";
}
document.getElementById("closeHospital").onclick = function() {
    document.getElementById("hospitalModal").style.display = "none";
}
document.getElementById("closePharmacy").onclick = function() {
    document.getElementById("pharmacyModal").style.display = "none";
}
document.getElementById("closeFuneral").onclick = function() {
    document.getElementById("funeralModal").style.display = "none";
}
document.getElementById("closeMypage").onclick = function() {
    document.getElementById("mypageModal").style.display = "none";
}
// 모달 밖 클릭 시 닫기
window.onclick = function(event) {
    if (event.target == document.getElementById("loginModal")) {
        document.getElementById("loginModal").style.display = "none";
    }
    if (event.target == document.getElementById("signupModal")) {
        document.getElementById("signupModal").style.display = "none";
    }
    if (event.target == document.getElementById("hospitalModal")) {
        document.getElementById("hospitalModal").style.display = "none";
    }
    if (event.target == document.getElementById("pharmacyModal")) {
        document.getElementById("pharmacyModal").style.display = "none";
    }
    if (event.target == document.getElementById("funeralModal")) {
        document.getElementById("funeralModal").style.display = "none";
    }
    if (event.target == document.getElementById("mypageModal")) {
        document.getElementById("mypageModal").style.display = "none";
    }
}
