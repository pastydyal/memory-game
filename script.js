$(function(){

    const icons = [
        '🐱','🐶','🦊','🐼',
        '🐵','🐸','🐰','🐙'
    ];

    let first = null;
    let second = null;
    let lock = false;

    let moves = 0;
    let matched = 0;

    let timer = 0;
    let interval;

    function shuffle(arr){
        return arr.sort(() => Math.random() - 0.5);
    }

    function startGame(){

        clearInterval(interval);

        timer = 0;
        moves = 0;
        matched = 0;

        first = null;
        second = null;
        lock = false;

        $('#moves').text(0);
        $('#time').text(0);
        $('#winBox').hide();

        const deck = shuffle([...icons, ...icons]);

        $('#game').empty();

        $.each(deck,function(index,item){

            $('#game').append(`
                <div class="card" data-icon="${item}">
                    <div class="face front">${item}</div>
                    <div class="face back">?</div>
                </div>
            `);

        });

        $('.card').hide().each(function(i){
            $(this).delay(i*50).fadeIn(200);
        });

        interval = setInterval(function(){
            timer++;
            $('#time').text(timer);
        },1000);
    }

    $(document).on('click','.card',function(){

        if(lock) return;
        if($(this).hasClass('flipped')) return;
        if($(this).hasClass('matched')) return;

        $(this).addClass('flipped');

        if(!first){
            first = $(this);
            return;
        }

        second = $(this);
        lock = true;

        moves++;
        $('#moves').text(moves);

        if(first.data('icon') === second.data('icon')){

            first.add(second).addClass('matched');

            matched += 2;

            first = null;
            second = null;
            lock = false;

            if(matched === 16){

                clearInterval(interval);

                $('#finalMoves').text(moves);
                $('#finalTime').text(timer);

                $('#winBox').slideDown();
            }

        }else{

            setTimeout(function(){

                first.add(second).removeClass('flipped');

                first = null;
                second = null;
                lock = false;

            },700);

        }

    });

    $('#restart').click(startGame);
    $('#again').click(startGame);

    startGame();

});