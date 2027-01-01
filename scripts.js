let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')
let container = document.querySelector('.container')
let items = container.querySelectorAll('.list .item')
let indicators = document.querySelector('.indicators')
let dots = indicators.querySelectorAll('ul li')
let list = container.querySelector('.list')

let active = 0
let firstPosotion = 0
let lastPosition = items.length - 1

nextButton.onclick = () => {
    list.style.setProperty('--calculation', 1)
    let itemOld = container.querySelector('.list .item.active')
    itemOld.classList.remove('active')

    active = active + 1 > lastPosition ? 0 : active + 1
    items[active].classList.add('active')

    let dotsOld = indicators.querySelector('ul li.active')
    dotsOld.classList.remove('active')
    dots[active].classList.add('active')

    indicators.querySelector('.number').innerHTML = String(active + 1).padStart(2, '0')
}

prevButton.onclick = () => {
    list.style.setProperty('--calculation', -1)
    let itemOld = container.querySelector('.list .item.active')
    itemOld.classList.remove('active')

    active = active - 1 < 0 ? lastPosition : active - 1
    items[active].classList.add('active')

    let dotsOld = indicators.querySelector('ul li.active')
    dotsOld.classList.remove('active')
    dots[active].classList.add('active')

    indicators.querySelector('.number').innerHTML = String(active + 1).padStart(2, '0')
}

let buttons = document.querySelectorAll('.information')
    buttons.forEach((button) => {
    button.onclick = () => {
    button.textContent = button.textContent.trim() == 'Saiba Mais' ? 'Compra Agora!' : 'Saiba Mais'
    }
})