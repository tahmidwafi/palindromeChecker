const container = document.querySelector("#output")
const result = document.createElement('h4')
result.classList.add('result', 'p-2', 'mt-2')
const input = document.createElement('input')
input.type = 'text'
input.classList.add('ps-4', 'pt-2', 'pb-2', 'text')

container.appendChild(input)

const btn = document.createElement('button')
btn.innerText = 'Check'
btn.classList.add('bbtn', 'btn-primary', 'btn2')
// btn.classList.add('btn-primary')
container.appendChild(btn)

container.appendChild(result)

function reverseString(inputString) {
    return inputString.split("").reverse().join("");
}

function palindrome() {
    let num = input.value
    let num2 = num.replace('/ /g', "")
    let num3 = num2.replace('/,/g', "")
    let num4 = num3.replace('/./g', "")
    let num5 = num4.toLowerCase()

    let reversed = reverseString(num5);

    if (num5 == reversed) {
        result.innerText = 'Palindrome';
        console.log(reversed)
    } else if (num5 != reversed) {
        result.innerText = 'Not Palindrome';
    }
}

btn.addEventListener("click", palindrome)
