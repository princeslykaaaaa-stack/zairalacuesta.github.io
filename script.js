const message = `hii zaira! happy new year, i hope next year makuha mo lahat ng gusto mo. sana maging mas magaan ang lahat para sa’yo, at matupad yung mga pangarap mo one by one. deserve mo yung peace at lahat ng good things na darating sayo next year. i hope u know na i’m always here for you and di mo need i-distance sarili mo sa akin if di ka okay or may problems ka kasi handa akong makinig anytime, kahit simpleng rant lang or kapag kailangan mo lang ng kausap and remember na hindi mo kailangang ayusin lahat mag isa. i believe in you, and i’m really proud of how far you’ve come. always rooting for you, palagi zai (˶˃ ᵕ ˂˶) .ᐟ.ᐟ`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}