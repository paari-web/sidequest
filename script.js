const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const message = document.getElementById("message");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
  message.textContent = "Hey thank you for loving me and accepting this request. 💖 You mean alot to me and im sry for being mean to you sometimes. i lauuuuuuu you and i loved what you did for me yesterday. smth hat no gf would have ever done. i know im a fatty one day i will becomme skinny. i will try to be more romantic as possible bringing you on more dates. love you the most and cant wait to marry you ";
});


