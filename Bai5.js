let response;
let totalRequests = 0;
let successfulRequests = 0;
let rejectedRequests = 0;
let pendingRequests = 0;
do {
  let response = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");
  if (response === "có") {
    totalRequests++;
    let readerName = prompt("Nhập tên bạn đọc:");
    let bookCode = prompt("Nhập mã sách muốn đặt trước:");
    let bookName = prompt("Nhập tên sách:");
    let expectedWaitDays = +prompt("Nhập số ngày dự kiến chờ (số nguyên ≥ 1):");
    let priority = +prompt(
      "Nhập ưu tiên (1 - Sinh viên bình thường, 2 - Giảng viên/Nghiên cứu sinh, 3 - Nhân viên thư viện/Đặc cách):",
    );
    if (expectedWaitDays > 45) {
      alert("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
      rejectedRequests++;
    } else if (priority === 3) {
      alert("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
      successfulRequests++;
    } else if (priority === 2 && expectedWaitDays <= 30) {
      alert("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu sinh");
      successfulRequests++;
    } else if (priority === 1 && expectedWaitDays <= 21) {
      alert("Đặt trước thành công");
      successfulRequests++;
    } else {
      alert("Đặt trước tạm thời - Chờ xét duyệt thêm");
      pendingRequests++;
    }
  }
} while (response === "có");
alert(
  `Báo cáo xử lý yêu cầu đặt mượn trước:\n
  Tổng số yêu cầu đã xử lý: ${totalRequests}\n
  Số yêu cầu đặt trước thành công: ${successfulRequests}\n
  Số yêu cầu bị từ chối: ${rejectedRequests}\n
  Số yêu cầu chờ xét duyệt: ${pendingRequests}\n`,
);
