
// Swiper
var swiper = new Swiper('.swiper', {
	slidesPerView: 1,
	spaceBetween: 0,
	effect: 'fade',
	fadeEffect: {
		crossFade: true
	},
	loop: true,
	autoplay: {
		delay: 5000,
		disableOnInteraction: false
	},
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
	navigation: {
		nextEl: '.swiperNext',
		prevEl: '.swiperPrev',
	},
});

var swiper2 = new Swiper('.moment', {
	slidesPerView: 1,
	spaceBetween: 0,
	effect: 'fade',
	fadeEffect: {
		crossFade: true
	},
	loop: true,
	autoplay: {
		delay: 5000,
		disableOnInteraction: false
	},
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
	navigation: {
		nextEl: '.swiperNext',
		prevEl: '.swiperPrev',
	},
});

// 스크롤 시
var widthChk = document.querySelector('header');
var nav = document.querySelector('.nav');
window.addEventListener('scroll', function() {
	var scrollTop = window.scrollY;
	console.log(scrollTop);
	if (scrollTop > 100) {
		nav.classList.add('on');
	} else {
		nav.classList.remove('on');
	}
});

// 메인 메뉴
var navBtn = document.querySelectorAll('header .activeSub > li > a');
var navSub = document.querySelectorAll('header .activeSub > li > div');
if(document.querySelector('header .nav').scrollWidth >= 1280){
	navBtn.forEach(function(el, idx) {
		el.addEventListener('mouseenter', function(e){
			navSub.forEach(function(e,ix){
				if(idx == ix) {
					e.classList.add('on');
				} else {
					e.classList.remove('on');
				}
			});
		});
	});

	document.querySelector('.nav').addEventListener('mouseleave', function(e){
		console.log('a');
		navSub.forEach(function(el){
			el.classList.remove('on');
		})
	});
};

// 띠배너 여부
var lineBtn = document.querySelector('.line-btn');
if (lineBtn) {
	navSub.forEach(function(el) {
		if (lineBtn) {
			el.classList.add('interval');
		} else {
			el.classList.remove('interval');
		}
	});
};

// 검색창
var searchBox = document.querySelector('.searchBox');
var header = document.querySelector('header');
var ranking = document.querySelector('.ranking');
searchBox.addEventListener('focus', function() {
	header.classList.add('hide');
	ranking.classList.add('on');
});
searchBox.addEventListener('blur', function() {
	header.classList.remove('hide');
	ranking.classList.remove('on');
});


//플로팅 메뉴
var flotingBtn = document.querySelector('.floting .close');
flotingBtn.addEventListener('click', function(e){
	e.preventDefault();
	document.querySelector('.floting').classList.toggle('off');
});

//나의 수강현황 접기
var infoBtn = document.querySelectorAll('.info .infoOpen');
infoBtn.forEach(function(el) {
	el.addEventListener('click', function(e){
		e.preventDefault();
		this.classList.toggle('on');
		document.querySelector('.info .myList').classList.toggle('on');
		if (el.classList.contains('on')) {
			if(el.classList.contains('webHidden')){
				el.innerText = '접기';
			} else {
				el.innerText = '접기';
			}
		} else {
			if(el.classList.contains('webHidden')){
				el.innerText = '나의 콘텐츠현황 보기';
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