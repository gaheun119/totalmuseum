$(document).ready(function(){
  /* header________________________________________ */
  $(".main").hover(function(){
    $(this).find(".gnb-sub").stop().slideDown();
  }, function(){
    $(this).find(".gnb-sub").stop().slideUp();
  });

  /* main-sub-exhibition________________________________________ */
if ($(".ban ul li").length > 0) {
  let bannerWidth = $('.ban ul li').width()+20;
  let bannerTimerExhi;

  $(".ban ul li:last").prependTo(".ban ul");
  $(".ban ul").css({"left":-bannerWidth+"px"});

  function bannerAuto(){
    $(".ban ul").stop().animate({left:"-="+bannerWidth+"px"},500,function(){
      $(".ban ul li:first-child").appendTo(".ban ul");
      $(this).css({left:-bannerWidth+"px"});
    });
  };
  bannerTimerExhi = setInterval(bannerAuto,3500);

  $(".exhi-banner").hover(function(){
    clearInterval(bannerTimerExhi);
  },function(){
    bannerTimerExhi = setInterval(bannerAuto,3500);
  });

  //이전보기
  $(".ban_btn .ban_left").click(function(){
    $(".ban ul").stop().animate({left:"+="+bannerWidth+"px"},500,function(){
      $(".ban ul li:last-child").prependTo(".ban ul");
      $(this).css({left:-bannerWidth+"px"});
    });
  });

  $(".ban_btn .ban_right").click(function(){
    $(".ban ul").stop().animate({left:"-="+bannerWidth+"px"},500,function(){
      $(".ban ul li:first-child").appendTo(".ban ul");
      $(this).css({left:-bannerWidth+"px"});
    });
  });
}

  /* p-exhibition________________________________________ */
  const exhibitions = document.getElementById('exhibitions');
  const btnGrid = document.querySelector('.btn-grid');
  const btnList = document.querySelector('.btn-list');

  if (exhibitions && btnGrid && btnList) {   
    btnGrid.addEventListener('click', () => {
      exhibitions.classList.remove('view-list');
      btnGrid.classList.add('active');
      btnList.classList.remove('active');
    });

    btnList.addEventListener('click', () => {
      exhibitions.classList.add('view-list');
      btnList.classList.add('active');
      btnGrid.classList.remove('active');
    });
  }

  // load-more
  $(".p-exhibition").addClass("is-hidden");
  $(".p-exhibition").slice(0,9).removeClass("is-hidden");

  $(".load-more").on("click", function(){
    $(".p-exhibition.is-hidden").slice(0,9).removeClass("is-hidden");
    if($(".p-exhibition.is-hidden").length == 0){
      $(this).hide();
      $(".end").fadeIn();
    }
  });

  /* project year________________________________________ */
  $(function () {
    var $wrap    = $('#projects'); 
    var $projects   = $wrap.find('.project');
    var $yearSel = $('#yearFilter');

    if ($wrap.length === 0 || $projects.length === 0) return;

    // 1) Year 셀렉트 자동 생성
    if ($yearSel.length === 0) {
      var $toolbar = $('<div class="toolbar"></div>').insertBefore($wrap);
      $toolbar.append('<label for="yearFilter" class="label">Year</label>');
      $toolbar.append('<select id="yearFilter" class="select"><option value="all">All</option></select>');
      $yearSel = $('#yearFilter');
    }

    // 2) 연도 옵션 자동 생성 (data-year 수집 → 내림차순)
    var years = Array.from(new Set(
      $projects.map(function (_, el) {
        return ($(el).attr('data-year') || '').trim();
      }).get()
    )).filter(Boolean).sort(function (a, b) {
      return parseInt(b, 10) - parseInt(a, 10);
    });

    years.forEach(function (y) {
      if ($yearSel.find('option[value="'+y+'"]').length === 0) {
        $yearSel.append('<option value="' + y + '">' + y + '</option>');
      }
    });

    // 3) 연도 필터 (처음엔 전부 보임)
    function applyYearFilter() {
      var y = $yearSel.val();
      if (y === 'all') {
        $projects.removeClass('is-hidden');
      } else {
        $projects.addClass('is-hidden')
              .filter('[data-year="' + y + '"]')
              .removeClass('is-hidden'); 
      }
    }

    $projects.removeClass('is-hidden');

    $yearSel.on('change', applyYearFilter);
  });


  /* about tab________________________________________ */
  if ($(".tab li").length > 0) {
    $(".tab li").click(function(){
      let tabNum = $(this).index();

      $(this).addClass("active");
      $(this).siblings().removeClass("active");

      let tabResult = $(this).attr("data-alt");
      $(".tab-contents div").removeClass("active");
      $("#" + tabResult).addClass("active");
    });
  }


  /* 로그인 검정버튼________________________________________ */
  const idInput = document.getElementById("id");
  const pwInput = document.getElementById("pw");
  const submitBtn = document.querySelector(".login .submit");
  const form = document.querySelector(".login");  

  if (idInput && pwInput && form && submitBtn) {
    function updateButton() {
      if (idInput.value.trim() !== "" && pwInput.value.trim() !== "") {
        submitBtn.classList.add("active");   // 검정
      } else {
        submitBtn.classList.remove("active"); // 회색
      }
    };

    idInput.addEventListener("input", updateButton);
    pwInput.addEventListener("input", updateButton);

    form.addEventListener("submit", (e) => {
      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
      }
    });
  };
  

});