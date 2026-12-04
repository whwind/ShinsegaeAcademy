

// 메인 메뉴
var navBtn = document.querySelectorAll('header .activeSub > li > a');
var navSub = document.querySelectorAll('header .activeSub > li > div');
var menu = document.querySelector('.menu');
var nav = document.querySelector('nav');
menu.addEventListener('click', function(e){
	nav.classList.toggle('on');
});
navBtn.forEach(function(el, idx) {
	el.addEventListener('click', function(e) {
		e.preventDefault();

		var isActive = el.classList.contains('on');

		navBtn.forEach(function(btn) {
			btn.classList.remove('on');
		});

		navSub.forEach(function(sub) {
			sub.classList.remove('on');
		});

		if (!isActive) {
			el.classList.add('on');
			navSub[idx].classList.add('on');
		}
	});
});

//플로팅 메뉴
var flotingBtn = document.querySelector('.floting .close');
if(flotingBtn){
	flotingBtn.addEventListener('click', function(e){
		e.preventDefault();
		document.querySelector('.floting').classList.toggle('off');
	});
}

//나의 수강현황 접기
var infoBtn = document.querySelectorAll('.info .infoOpen');
infoBtn.forEach(function(el) {
	el.addEventListener('click', function(e){
		e.preventDefault();
		this.classList.toggle('on');
		document.querySelector('.info .myList').classList.toggle('on');
		if (el.classList.contains('on')) {
			if(el.classList.contains('webHidden')){
				el.innerText = '나의 수강현황 접기';
			} else {
				el.innerText = '접기';
			}
		} else {
			if(el.classList.contains('webHidden')){
				el.innerText = '나의 수강현황 펼치기';
			} else {
				el.innerText = '회원님의 강좌 정보를 확인하세요.';
			}
		}
	});
});

var state = document.querySelectorAll('.state');
state.forEach(function(el) {
	el.addEventListener('click', function (e) {
		this.classList.toggle('on');
	});
});