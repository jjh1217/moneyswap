//Eenter key 방지 함수
function enterBrakey(e) { 
    if(e.keyCode==13 && e.srcElement.type != "textarea") 
    return false; 
}

//스크롤 내릴 시 header 효과
$(window).scroll(function(){
    var scroll_bar = $(this).scrollTop();
    if(scroll_bar > 0) {
        $("header").addClass("down");
    } else {
        $("header").removeClass("down");
    }
});

//메뉴 열기
$(".header-menu").on("click", function(){
    if($(window).width() < 765) {
        $("header, .wrap").animate({
            left: "-220px"
        }, 350);
        $(".menu-warp").animate({
            right: "0"
        }, 350);
    } else {
        $("header, .wrap").animate({
            left: "-300px"
        }, 350, function(){});
        $(".menu-warp").animate({
            right: "0"
        }, 350);
    }
});

//메뉴 닫기
$(".menu-op").on("click", function(){
    $("header, .wrap").animate({
        left: "0"
    }, 350);
    $(".menu-warp").animate({
        right: "-100%"
    }, 350);
});

//에러 닫기
$(".error-box").on("click", "button", function(){
    $(".error-wrap").fadeOut(200);
});

//board_filter 열기
$('.board_filter h3').on('click', function(){
    $(this).toggleClass("filter_active");
    if($(this).hasClass("filter_active")) {
        $(this).siblings('p').slideDown(200);
    } else {
        $(this).siblings('p').slideUp(200);
    }
});

//board_filter 닫기
$(document).on("click", function(e){
    if(e.target.className =="filter_active"){return false}
    $(".board_filter h3").removeClass("filter_active");
    $(".board_filter div p").slideUp(200);
});

//아코디언
$(".acco_list").on("click", "h3", function(){
    $(this).toggleClass("active");
    if($(this).hasClass("active")){
        $(this).siblings("div").slideDown(200);
    } else {
        $(this).siblings("div").slideUp(200);
    }
});

//말줄임 표시
$(".ms_short.addr").each(function(){
    var t_og = $(this).text();
    var w_comb = t_og.substr(0, 4) + " .... " + t_og.substr(-4, 4);
    $(this).text(w_comb);
    $(this).siblings(".ms_bubble").text(t_og);

});

//말풍선 보여주기
$(".ms_short").on("click", function(){
    $(".ms_bubble").hide();
    if($(this).hasClass("t-ellip")){
        $(this).siblings(".ms_bubble").text($(this).text());
    }
    $(this).siblings(".ms_bubble").show();
});

//말풍선 숨기기
$("html").click(function(e) { 
    if(!$(e.target).hasClass("ms_short")){
        $(".ms_bubble").hide();
    }
});

//클립보드 복사
$(".copyBtn").on("click", function(){
    var copyText = $(this).parent().siblings(".copyText").text();
    var createInput = "<input type='text'>";
    $(this).append(createInput);
    $(this).children("input").val(copyText);
    $(this).children("input").select();
    document.execCommand("copy");
    $(this).children("input").remove();
    confirmOpen();
    showGate();
    $(".gate p").html("Address copied successfully.<br>Please check the copied address again.");
});

//비밀번호 보기
$(".form-view").on("click", function(){
    $(this).toggleClass("on");
    if($(this).hasClass("on")) {
        $(this).siblings("input").attr("type", "text");
    } else {
        $(this).siblings("input").attr("type", "password");
    }
});

//숫자만 입력 가능 (소수점 가능)
$(".form-num input").on("input", function(){
    this.value = this.value.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1");
});

//체크 효과
$(".form-chk input[type='checkbox']").on("click", function(){
    if ($(this).prop("checked")) {
        $(this).parents("label").addClass("active");
    } else {
        $(this).parents("label").removeClass("active");
    }
});

//submit 유효성 검사
$(".confirm-open").on("click", function(){
    confirmOpen();
    var is_val = true;
    $(".form-box input").each(function(){
        if($(this).parents().hasClass("user_name")) {
            //이름
            if($(this).val() == "") {
                $(".gate p").html("Please enter an Name");
                return is_val = false;
            }
        } else if($(this).parents().hasClass("user_email")) {
            //이메일
            var filter = /^([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;
            if($(this).val() == "") {
                $(".gate p").html("Please enter an E-mail");
                return is_val = false;
            } else if(!filter.test($(this).val().trim())) {
                $(".gate p").html("E-mail format is incorrect");
                return is_val = false;
            }
        } else if($(this).parents().hasClass("user_id")) {
            //아이디
            if($(this).val() == "") {
                $(".gate p").html("Please enter an ID");
                return is_val = false;
            }
        } else if($(this).parents().hasClass("user_psw")) {
            //비밀번호
            if($(this).val() == "") {
                $(".gate p").html("Please enter an Password");
                return is_val = false;
            }
        } else if($(this).parents().hasClass("user_pswChk")) {
            //비밀번호 확인
            if($(this).val() == "") {
                $(".gate p").html("Please enter an Password once again");
                return is_val = false;
            }
        } else if($(this).parents().hasClass("user_pswNew")) {
            //새로운 비밀번호
            if($(this).val() == "") {
                $(".gate p").html("Please enter an New Password");
                return is_val = false;
            }
        } else if($(this).parents().hasClass("user_pswWallet")) {
            //지갑 비밀번호
            if($(this).val() == ""){
                $(".gate p").html("Please enter an Wallet Password");
                return is_val = false;
            } else {
                if($(this).val().length < 8) {
                    $(".gate p").html("Please enter Wallet Password 8 digit");
                    return is_val = false;
                }
            }
        } else if($(this).parents().hasClass("certify_num")) {
            //인증 번호
            if($(this).val() == "") {
                $(".gate p").html("Please enter an Certify Number");
                return is_val = false;
            }
        } else if($(this).parents().hasClass("certify_otp")) {
            //인증 OTP
            if($(this).val() == "") {
                $(".gate p").html("Please enter an OTP Number");
                return is_val = false;
            } else {
                if($(this).val().length < 6) {
                    $(".gate p").html("Please enter OTP Number 6 digit");
                    return is_val = false;
                }
            }
        } else if($(this).parents().hasClass("chk_terms")) {
            //서비스 이용 약관
            if(!$(this).prop("checked")){
                $(".gate p").html("Please check Terms of Use");
                return is_val = false;
            }
        } else if($(this).parents().hasClass("chk_policy")) {
            //개인정보처리방침
            if(!$(this).prop("checked")){
                $(".gate p").html("Please check Privacy Policy");
                return is_val = false;
            }
        }
    });

    console.log("form 결과 : " + is_val);

    if(is_val) {
        showPass();
    } else {
        showGate();
    }
});

//확인 모달 - 닫기 (확인 - submit)
$(".confirm-done").on("click", function(){
    confirmClose();
    if($(this).prop("tagName") == "BUTTON") {
        console.log("form submit 성공");
        //$(this).attr("type", "submit");
        $(".loading").fadeIn(200);
        setTimeout(() => {
            $(location).attr("href", "./main.html");
        }, 2000);
    }
});

//확인 모달 - 닫기 (휘소)
$(".confirm-cancel, .confirm-error").on("click", function(){
    confirmClose();
});

//확인 모달 - 열기 함수
function confirmOpen(){
    $(".confirm-wrap").fadeIn(200);
}

//확인 모달 - 닫기 함수
function confirmClose(){
    $(".confirm-wrap").fadeOut(200);
}

//확인 모달 - last 보여주기
function showPass(){
    $(".confirm-box.gate").hide();
    $(".confirm-box.pass").show();
}

//확인 모달 - gate 보여주기
function showGate(){
    $(".confirm-box.pass").hide();
    $(".confirm-box.gate").show();
}

//숫자 콤마(,) 표시 함수
function comaPlus(price) {
    var parts = price.toString().split("."); 
    return parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (parts[1] ? "." + parts[1] : "");
}

//숫자 콤마(,) 제거 함수
function comaMinus(price) {
    price = "" + price.replace(/,/gi, "");
    return (parseFloat(price.replace(/(^\s*)|(\s*$)/g, "")));
}