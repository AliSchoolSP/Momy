
function playSurprise() {

    const song = document.getElementById("birthday-song");

    const message = document.getElementById("surprise-message");

    const button = document.getElementById("surprise-button");


    // Show birthday message

    message.innerHTML = `
        ❤️ 🎉 💐 ❤️

        <br><br>

        SURPRISE, MOM!

        <br><br>

        This song is just for you!

        <br>

        Happy 50th Birthday!

        <br><br>

        You are loved more than you will ever know.

        <br><br>

        I love you so much! ❤️
    `;


    // Play the song

    song.play().catch(() => {

        message.innerHTML += `
            <br>
            Please press play to start your song.
        `;

    });


    // Disable button after clicking

    button.disabled = true;

    button.innerText = "Your Surprise Is Unlocked! ❤️";


    // Create floating hearts

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("span");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.fontSize = "25px";

        heart.style.zIndex = "9999";

        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);


        heart.animate(
            [
                {
                    transform: "translateY(0)",
                    opacity: 1
                },

                {
                    transform: "translateY(-110vh)",
                    opacity: 0
                }
            ],

            {
                duration: 4000 + Math.random() * 2000,

                easing: "ease-out"
            }
        );


        setTimeout(() => {

            heart.remove();

        }, 6000);

    }

}
