const tabBlocks = document.querySelectorAll('.tab_content_block');
const tabItems = document.querySelector('.tab_content_items');
const tabs = document.querySelectorAll('.tab_content_item');

const hideBlocks = () => {
  tabBlocks.forEach(block => {
    block.style.display = 'none'
  })
  tabs.forEach(btn => {
    btn.classList.remove('tab_content_item_active');
  })
}

const showBlock = (index = 0) => {
  tabBlocks[index].style.display = 'block';
  tabs[index].classList.add('tab_content_item_active')
}


hideBlocks();
showBlock(0);

tabItems.addEventListener('click', (event) => {
  if(event.target.tagName.toLowerCase() === 'button'){
    tabs.forEach((item, index) => {
      if(event.target == item){
        hideBlocks();
        showBlock(index);
      }
    })
  }
})

let currentIndex = 0;

function autoSlide() {
  currentIndex++;

  if (currentIndex >= tabBlocks.length) {
    currentIndex = 0; 
  }

  hideBlocks();
  showBlock(currentIndex);
}


let sliderInterval = setInterval(autoSlide, 5000);
