//Loại vòng lặp mà biết trước được số lần lặp (for)
// for (Khởi tạo ; điều kiên ; bước nhảy) {
//      block code để viết logic nghiệm vụ
// }

// Ví dụ: in ra các số từ 1 đến 10
// for (let index = 1; index <= 10; index++) {
//   console.log("Số thứ tụ: ", index);
// }

// B1: index = 1
// B2: Kiểm tra điều kiện
// B2.1: Nếu điều kiện đúng => Code sẽ chạy và in ra index = 1
// B2.1.1: Sau khi thực hiện xong login block code - > Tăng giá trị lên 1 (Vào bước nhảy)
// B2.1.2: Đi kiểm tra điều kiên -> Quay về B2
// B2.2: Điều kiện sai => kết thức vòng lặp

//Tính tổng các số từ 1 đến 20
let sum = 0;
for (let i = 0; i <= 20; i++) {
  // Cứ mỗi lần duyệt , tiến hành cộng dồn các giá trị
  sum += i;
}
console.log(sum);

// In ra bảng cửu chương

for (let i = 1; i <= 10; i++) {
  for (let j = 0; j <= 10; j++) {
    console.log(`${i} × ${j} = ${i * j}`);
  }
}

// Vòng lặp không biết trước được số lần lặp (while, do - while)

let i = 1;
while (i <= 10) {
  console.log("i = ", i);
  i++;
}

// Xây dựng ứng dụng đoán số
// let number = "";
// while (number !== "123") {
//   number = prompt("vui lòng nhập số");
// }
// console.log("Số bạn đoán đúng là: ", number);

// Xây dựng ứng dụng kiểm tra số nguyên dương

// let number = "";
// while (number <= 0) {
//   number = +prompt("Nhập số nguyên bất kì:");
// }
// console.log("Số vừa nhập là: ", number);

// vòng lặp do - while
let number = 0;
do {
  number++;
  console.log(number);
} while (number < 10);

// giới hạn nhập mật khẩu đăng nhập vào app ngân hàng
let count = 0;
let passwd = "";
do {
  passwd = prompt("Vui lòng nhập mật khẩu");
  if (passwd !== "123") {
    count++;
  }
} while (count < 3 && passwd !== "123");

if (count === 3) alert("Tài Khoản đã bị khóa!");
else alert("Đăng nhập thành công");
