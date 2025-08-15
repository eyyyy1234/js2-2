let buttons = document.querySelectorAll(".button");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        let productName = btn.closest(".box_p").querySelector(".p").textContent;
        let priceText = btn.closest(".box_p").querySelector(".p1").textContent;
        let price = parseInt(priceText.replace(/\D/g, ""));
        let count = prompt(`${productName} nechta zakaz qilmoqchisiz?`);
        if (!count || isNaN(count) || count <= 0) {
            alert("itimos togri son kiriting");
            return;
        }

        let total = price * count;

        let confirmOrder = confirm(`${count} ta ${productName} jami narxi ${total.toLocaleString()} so'm \n Mahsulotni zakaz qilasizmi`);

        if (confirmOrder) {
            alert("Buyurtma qabul qilindi ");
        } else {
            alert("Buyurtma bekor qilindi");
        }
    });
});
