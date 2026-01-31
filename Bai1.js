let number = prompt("Hôm nay có bao nhiêu lượt mượn sách?");
let i;
for (i = 0; i < number; i++) {
  let userName = prompt("Tên Người Mượn");
  let bookName = prompt("Tên Sách");
  let date = prompt("Số Ngày Mượn (từ 1 đến 30 ngày)");
  if (date > 14) {
    alert("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
  } else {
    alert("Mượn thành công");
  }
}
console.log("Tổng số lượt mượn", i);
