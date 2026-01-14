// console.log("script running...")
// document.querySelector('.close').style.display='none';
// document.querySelector('.menu').addEventListener("click", ()=>{
//     document.querySelector('.sidebarGo').classList.toggle('sidebarGo');
// })


// console.log("script running...");

// const sidebar = document.querySelector('.sidebar');
// const menu = document.querySelector('.menu');
// const closeBtn = document.querySelector('.close');

// closeBtn.style.display = 'none';

// menu.addEventListener('click', () => {
//     sidebar.classList.remove('sidebarGo');
//     menu.style.display = 'none';
//     closeBtn.style.display = 'block';
// });

// closeBtn.addEventListener('click', () => {
//     sidebar.classList.add('sidebarGo');
//     closeBtn.style.display = 'none';
//     menu.style.display = 'block';
// });

console.log("script running...");

const sidebar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu');
const closeBtn = document.querySelector('.close');

closeBtn.style.display = 'none';

// OPEN SIDEBAR
menu.addEventListener('click', () => {
    sidebar.classList.remove('sidebarGo');
    menu.style.display = 'none';

    // delay showing cross
    setTimeout(() => {
        closeBtn.style.display = 'block';
    }, 300);
});

// CLOSE SIDEBAR (CROSS)
closeBtn.addEventListener('click', () => {
    sidebar.classList.add('sidebarGo');
    closeBtn.style.display = 'none';

    // delay showing menu icon
    setTimeout(() => {
        menu.style.display = 'block';
    }, 300);
});
