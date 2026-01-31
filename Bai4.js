let response;
let lostBooks = 0;
let outOfStockBooks = 0;
let manyStockBooks = 0;
let normalStockBooks = 0;
do {
  response = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");
  if (response === "có") {
    let bookCode;
    do {
      bookCode = prompt("Nhập mã sách:");
    } while (bookCode.trim() === "");
    let bookName = prompt("Nhập tên sách:");
    let actualQuantity = +prompt(
      "Nhập số lượng thực tế đang có trong kho (số nguyên ≥ 0):",
    );
    let status = +prompt("Nhập tình trạng sách (1 - Bình thường, 2 - Mất):");
    if (status === 2) {
      // alert("Sách mất");
      lostBooks++;
    } else if (status === 1 && actualQuantity === 0) {
      // alert("Sách hết (vẫn còn trong hệ thống)");
      outOfStockBooks++;
    } else if (status === 1 && actualQuantity >= 10) {
      // alert("Sách tồn kho nhiều");
      manyStockBooks++;
    } else if (status === 1 && actualQuantity >= 1 && actualQuantity <= 9) {
      // alert("Sách tồn kho bình thường");
      normalStockBooks++;
    }
  }
} while (response === "có");
alert(
  `Báo cáo kiểm kê sách:\n
  Tổng số sách đã kiểm kê: ${lostBooks + outOfStockBooks + manyStockBooks + normalStockBooks} cuốn\n
  Số sách mất: ${lostBooks} cuốn\n
  Số sách hết hàng: ${outOfStockBooks} cuốn\n`,
);
