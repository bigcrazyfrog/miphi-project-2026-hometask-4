type DeliveryMethod = "pickup" | "courier";

interface Order {
    productName: string;
    unitPrice: number;
    quantity: number;
    deliveryMethod: DeliveryMethod;
    isUrgent: boolean;
}

function calculateOrder(order: Order) {
    const subtotal = order.unitPrice * order.quantity;
    const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
    const urgencyFee = order.isUrgent ? 500 : 0;
    const total = subtotal + deliveryCost + urgencyFee;

    return { subtotal, deliveryCost, urgencyFee, total };
}

function printOrder(order: Order): void {
    const { subtotal, deliveryCost, urgencyFee, total } = calculateOrder(order);

    console.log(`Заказ: ${order.productName}`);
    console.log(`Подытог: ${subtotal} руб.`);
    console.log(`Доставка: ${deliveryCost} руб.`);
    console.log(`Доплата за срочность: ${urgencyFee} руб.`);
    console.log(`Итого: ${total} руб.`);
}

const stickerOrder: Order = {
    productName: "Набор стикеров",
    unitPrice: 150,
    quantity: 4,
    deliveryMethod: "pickup",
    isUrgent: false,
};

const tShirtOrder: Order = {
    productName: "Футболка",
    unitPrice: 900,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
};

printOrder(stickerOrder);
console.log();
printOrder(tShirtOrder);