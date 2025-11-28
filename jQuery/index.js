$("h1").css(
    {
        'color': 'blue',
        'font-size': '4rem',
        'font-family': 'arial',
        'color': 'red',
    }
);

$(function () {  
    const $ask = $('.ask');    
    const askEl = $ask[0];     

    $("#gamau").on('mouseenter', function () {

        const maxX = window.innerWidth - askEl.offsetWidth;
        const maxY = window.innerHeight - askEl.offsetHeight;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        $ask.css({
            top: randomY,
            left: randomX,
            position: 'absolute'
        });
    });

    $("#mau").on('click', function () {
        $ask.html("<h1>Yayy Thank Youuuu <3</h1>");
    });
});
