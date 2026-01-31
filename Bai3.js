let successfulExtensions = 0;
let failedExtensions = 0;
let response;
do {
  response = prompt("Có yêu cầu gia hạn mới không? (có/không)");
  if (response === "có") {
    let readerName = prompt("Nhập tên bạn đọc:");
    let bookName = prompt("Nhập tên sách:");
    let daysBorrowed = +prompt(
      "Nhập số ngày đã mượn hiện tại (số nguyên ≥ 1):",
    );
    let daysToExtend = +prompt(
      "Nhập số ngày muốn gia hạn thêm (số nguyên ≥ 1):",
    );
    let totalDays = daysBorrowed + daysToExtend;
    if (totalDays > 60) {
      alert("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
      failedExtensions++;
    } else if (daysBorrowed > 45) {
      alert("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
      failedExtensions++;
    } else {
      alert("Gia hạn thành công");
      successfulExtensions++;
    }
  }
} while (response === "có");
alert(
  "Số lần gia hạn thành công: " +
    successfulExtensions +
    "\nSố lần gia hạn không thành công: " +
    failedExtensions,
);
