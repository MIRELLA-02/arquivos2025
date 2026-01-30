let count = 0;

const valor = document.querySelector("#valor");
const btns = document.querySelectorAll(".btn");
const fund = document.querySelector("body");

btns.forEach (function (btn) {
    btn.addEventListener("click",function(e){
        const styles = e.currentTarget.classList;
        if(styles.contains("menos")){
            count--;
        }
        else if(styles.contains("mais")){
            count++;
        }
        else{
            count = 0;
        }

        if(count > 0){
            valor.style.color = "green";
        }
       else if(count < 0){
            valor.style.color = "red";
        }
       else{
        valor.style.color ="#ff3892ff";
        }
        valor.textContent = count;
    
      if (count < 10) {
      fund.style.backgroundColor = "#fa9e9eff";
    } else if (count < 20) {
      fund.style.background = "#edf3afff";
    } else if (count < 30) {
      fund.style.background = "#c1eba5ff";
    } else if (count < 40) {
      fund.style.background = "#9ee9faff";
    } else if (count < 50) {
      fund.style.background = "#ebbefdff";
    } 
});
      
    
    });
