function sum (a,b) {
    return a+b
}

let btn = document.querySelector('section button')

btn.addEventListener('click', function() {
    let nums = document.querySelectorAll('section input')
    let rezult = document.querySelector('section p')
    rezult.innerHTML = `Сумма: ${nums[0].value} + ${nums[1].value} = ` + sum(nums[0].value*1, nums[1].value*1)
})

