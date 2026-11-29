//5000 > 5000 - false - меняется только product.
//15000 > 5000 - true - меняется acc и product на шаг.
//3500 > 15000 - false - меняется только product.
//45000 > 15000 - true - меняется acc и product на шаг.

const orders = [
  {
    id: 1,
    customer: " Артём",
    status: "completed",
    city: "Алматы",
    products: [
      { name: "Ноутбук", category: "tech ", price: 350000, quantity: 1 },
      { name: "Мышка", category: "tech", price: 5000, quantity: 2 },
    ],
  },
  {
    id: 2,
    customer: "Эльман",
    status: "pending",
    city: "Тараз",
    products: [
      { name: "Кроссовки", category: "clothes", price: 35000, quantity: 2 },
      { name: "Футболка", category: "clothes", price: 8000, quantity: 3 },
    ],
  },
  {
    id: 3,
    customer: "Олег",
    status: "completed",
    city: "Алматы",
    products: [
      { name: "Телефон", category: "tech", price: 250000, quantity: 2 },
      { name: "Чехол", category: "accessories", price: 4000, quantity: 2 },
    ],
  },
  {
    id: 4,
    customer: "Юрий",
    status: "completed",
    city: "Алматы",
    products: [
      { name: "Клавиатура", category: "tech", price: 15000, quantity: 1 },
      { name: "Наушники", category: "tech", price: 25000, quantity: 2 },
    ],
  },
  {
    id: 5,
    customer: "Зафар",
    status: "cancelled",
    city: "Астана",
    products: [{ name: "Куртка", category: "clothes", price: 45000, quantity: 1 }],
  },
  {
    id: 6,
    customer: "Дима",
    status: "completed",
    city: "Тараз",
    products: [
      { name: "Монитор", category: "tech", price: 120000, quantity: 2 },
      { name: "Мышка", category: "tech", price: 5000, quantity: 3 },
    ],
  },
];

const updateOrders = orders.map((el) => {
  const totalPrice = el.products.reduce((acc, product) => {
    return acc + product.price * product.quantity;
  }, 0);

  const totalQuantity = el.products.reduce((acc, product) => {
    return acc + product.quantity;
  }, 0);

  return { ...el, totalPrice, totalQuantity }; // Добавление нового объекта в массив
});

console.log(updateOrders);

// Запомнить, что в редьюсе АКК обязательно используется, то что в конце скобки после зпятой, это его начальное значение

//Задание вывести массив с объектами со статусом Комплитед, и с сумой заказа не менее 150К, и с кол-вом таваров не менее 3х

const finalOrder = updateOrders.filter((el) => {
  return el.status === "completed" && el.totalPrice > 150000 && el.totalQuantity > 3;
});

console.log(finalOrder);

// применить скидку к кажому заказу кроме заказов со статусом канселд. От 150К 10%, от 200К 20%

const orderLast = updateOrders.map((el) => {
  let discountPrice = 0;
  if (el.status !== "canselled") {
    if (el.totalPrice >= 150000) {
      discountPrice = 15;
    } else if (el.totalPrice >= 200000) {
      discountPrice = 20;
    }
    const finalPrice = el.totalPrice - el.totalPrice * (discountPrice / 100);

    return { ...el, finalPrice };
  }
});

const expensiveItem = updateOrders.filter((el) => {
  const expensiveProducts = el.products.filter((product) => {
    return product.price > 100_000;
  });

  return expensiveProducts.length > 0;
});

console.log(expensiveItem);

// .length показывает, сколько элементов в массиве

const expensiveOrdr = updateOrders.filter((el) => {
  return el.status === "completed";
});

const mostExpensive = expensiveOrdr.reduce((bestOrder, currentOrder) => {
  if (currentOrder.totalPrice > bestOrder.totalPrice) {
    return currentOrder;
  }

  return bestOrder;
}, expensiveOrdr[0]);

console.log(mostExpensive);
