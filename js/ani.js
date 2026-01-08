$(function(){

  $(".side-bar").hide();

  $(window).scroll(function(){
    let scrPosition = $(this).scrollTop();

    // 스크롤이 300 이상일 때 top 버튼 보이기
    if(scrPosition >= 250){
      $(".side-bar").fadeIn();    
    } else {
      $(".side-bar").fadeOut(); 
    }
  });

  $(".side-bar").click(function(){
    $("html, body").animate({scrollTop: "0"}); 
  });

  /* ani_____________________________________________________ */
  let ani = $(".ani");

  $(window).on("load scroll", function(){ 
    const header = $("header");
    const visuHeight = $(".visual").outerHeight();
    const h_Height = header.outerHeight();
    const scrollTop= $(window).scrollTop();

    header.addClass("load");

    if(scrollTop >= visuHeight - h_Height){
      header.addClass("down");
    }else{
      header.removeClass("down");
    };
  });

  allMenu();

  function allMenu(){
    const allMenu = $("header .btn_all_menu");
    const $header = $("header"); 
    const allBg = $(".allMenuWrapBg");

    allMenu.click(function(e){
      e.preventDefault(); 

      if($header.hasClass("active") == false){ 
        $header.addClass("active");
        allBg.fadeIn(300);
      }else{
        $header.removeClass('active');
        allBg.fadeOut(300);
      };
    });
  };

  $.fn.scrollMoving = function(){
    let elementTop = $(this).offset().top; 
    let elementBottom = elementTop + $(this).outerHeight();

    let viewportTop = $(window).scrollTop();
    let viewportBottom = viewportTop + $(window).height();
    
    return (viewportTop < elementBottom) && (elementTop < viewportBottom);
  };

  function handleScrollOnce(){ // [NEW]
    $(".ani").each(function(){
      const $el = $(this);

      if ($el.data("animated") === true) return; // [NEW] 이미 실행된 요소는 스킵

      if ($el.scrollMoving()){
        $el.addClass("moving");         // [UNCHANGED]
        $el.data("animated", true);     // [NEW] 1회 실행 플래그 저장
      }
      // [REMOVED] else { $el.removeClass("moving"); }  // 더 이상 해제하지 않음(1회 유지)
    });

    // [NEW] 모든 요소가 끝나면 스크롤 리스너 해제(성능)
    if ($(".ani").filter(function(){ return $(this).data("animated") !== true; }).length === 0){
      $(window).off("scroll.handleAni");
    }
  }

  // [CHANGED] 기존 'load scroll' 익명 핸들러 → 이름 있는 핸들러로 교체
  $(window).on('load.handleAni scroll.handleAni',handleScrollOnce); // [CHANGED]
});