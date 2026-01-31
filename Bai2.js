let number = prompt("Hôm nay có bao nhiêu lượt trả sách?");
let i;
let cost = 0;
for (i = 0; i < number; i++) {
  let userName = prompt("Tên Người Mượn");
  let bookName = prompt("Tên Sách");
  let date = prompt("Số ngày đã mượn thực tế (từ 1 đến 30 ngày)");
  if (date <= 14) {
    alert("Trả đúng hạn");
  } else if (15 <= date <= 21) {
    alert("Trả muộn nhẹ" + "Phạt nhắc nhở");
    cost++;
  } else {
    alert("Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
    cost++;
  }
}
console.log("Tổng số lượt mượn: ", i);
console.log("Số lượt trả muộn (≥ 15 ngày): ", cost);
