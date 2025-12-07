const ball = document.querySelector('.ball');
console.log('ball');
popmotion.animate({
    from: "0px",
    to: "500px",
    repeat: Infinity,
    repeatType: "mirror",
    type: "sring",
    onUpdate (update) {
        console.log(update);
        ball.style.top = update;
    }
});

//# sourceMappingURL=animation.b75bd955.js.map
