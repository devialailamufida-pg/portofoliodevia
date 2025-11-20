    const text = "✨ Welcome To My Personal CV ✨";
    const el = document.getElementById("welcome");
    let i = 0;
    function typing(){
      if(i <= text.length){
        el.textContent = text.slice(0,i);
        i++;
        setTimeout(typing,80);
      }
    }
    typing();

    const buttons = document.querySelectorAll("nav button");
    const pages = document.querySelectorAll(".page");
    buttons.forEach(btn=>{
      btn.addEventListener("click",()=>{
        pages.forEach(p=>p.classList.remove("active"));
        document.getElementById(btn.dataset.target).classList.add("active");
      });
    });
  