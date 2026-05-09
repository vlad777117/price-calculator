// let personalDiscount = document.querySelector('.personalDiscount');
// let price = document.querySelector('.price');
// let button = document.querySelector('button');

// let personalDiscountNumber = Number(personalDiscount);
// let priceNumber = Number(price);
// let AlmostFinalPriceNumber = Number(AlmostFinalPrice);

// let AlmostFinalPrice = price - personalDiscount;
// let finalPrice = (AlmostFinalPrice * 21) / 100;

// button.addEventListener('click', () =>{
// console.log(finalPrice);
// })

export function priceAfterAll() {
  let personalDiscount = document.querySelector(".personalDiscount");
  let price = document.querySelector(".price");
  let button = document.querySelector(".btn");
  let result = document.querySelector(".result");

  button.addEventListener("click", () => {
    const p = +price.value;
    const d = +personalDiscount.value;

    const finalPrice = p * (1 - d / 100) * 0.79;

    console.log(finalPrice);
    result.textContent = `Итоговая цена: ${finalPrice} `;
  });
}

priceAfterAll();

// console.log(personalDiscount.value);

// function finalPrice(personalDiscount, price) {
//    let finishPrice = price + personalDiscount
// }

//  let finishPrice = price + personalDiscount

// console.log(finishPrice);

// query selector value занести в переменные
// отнять от итоговой переменной проценты
