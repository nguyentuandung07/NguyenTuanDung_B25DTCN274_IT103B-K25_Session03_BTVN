let count = 0;
let passwd = "";
let isloginSuccessfull = false;
do {
  passwd = prompt("Nhập mật khẩu đăng nhập:");
  if (passwd !== "admin123") {
    count++;
    if (count >= 3) {
      alert("Tài khoản đã bị khóa");
    }
  } else {
    alert("Đăng nhập thành công!");
    isloginSuccessfull = true;
  }
} while (count < 3 && passwd !== "admin123");
if (isloginSuccessfull) {
  let choine;
  let totalBooks;
  let totalPrice = 0;
  let message = "";
  do {
    choine = +prompt("Vui Lòng Nhập Lựa Chọn: ");
    switch (choine) {
      case 1:
        totalBooks = +prompt("Nhập số lượng sách");
        for (let i = 1; i <= totalBooks; i++) {
          let price = +prompt(`Nhập giá tiền cuốn sách thứ ${i}:`);
          if (price <= 0 || isNaN(price)) {
            alert("Giá tiền không hợp lệ");
            continue;
          }
          totalPrice += price;
        }
        alert("Tổng giá trị nhập kho đợt này là: " + totalPrice);
        break;
      case 2:
        for (let i = 1; i <= 3; i++) {
          for (let j = 1; j <= 5; j++) {
            if (i === 2 && j === 3) {
              message += `Khu vực ${i} - Kệ ${j} (Đang sửa chữa)\n`;
            } else {
              message += `Khu vực ${i} - Kệ ${j}\n`;
            }
          }
        }
        alert(message);
        break;
      case 3:
        alert("Hẹn gặp lại!");
        break;
      default:
        alert("Lựa chọn không hợp lệ!");
        break;
    }
  } while (choine !== 3);
}
