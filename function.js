const title16 = document.getElementById('_16')
const title15 = document.getElementById('_15')

const subpageContainer16 = document.getElementById('_16subpage')
const subpageContainer15 = document.getElementById('_15subpage')




const subpageContainer = document.querySelector('.subpage')
const header = document.querySelector('.header')

title16.addEventListener('click', func16);
title15.addEventListener('click', func15);

subpageContainer16.addEventListener('click', func16);
subpageContainer15.addEventListener('click', func15);


function func16(){
    if (subpageContainer16.style.display === "none") {
        subpageContainer16.style.display = "block";
      } else {
        subpageContainer16.style.display = "none";
      }

}

function func15(){
    if (subpageContainer15.style.display === "none") {
        subpageContainer15.style.display = "block";
      } else {
        subpageContainer15.style.display = "none";
      }
}


