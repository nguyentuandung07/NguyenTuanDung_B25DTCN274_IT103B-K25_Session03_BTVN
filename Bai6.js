let response;
let totalRequests = 0;
let feedbackLight = 0;
let feedbackMedium = 0;
let feedbackHeavy = 0;
let suggestedImprovements = 0;
let severityNegative = 0;
do {
  response = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");
  if (response === "có") {
    totalRequests++;
    let readerName;
    do {
      readerName = prompt("Nhập tên bạn đọc (không được để trống):");
    } while (!readerName);
    let readerID = prompt("Nhập mã thẻ bạn đọc (nếu có, có thể để trống):");
    let feedbackType;
    do {
      feedbackType = prompt(
        "Nhập loại phản hồi (1 = Phàn nàn/Khiếu nại, 2 = Đề xuất cải thiện, 3 = Phản hồi tích cực/Khen ngợi):",
      );
    } while (!["1", "2", "3"].includes(feedbackType));
    let severityLevel = null;
    if (feedbackType === "1") {
      do {
        severityLevel = prompt(
          "Nhập mức độ nghiêm trọng (1 = Nhẹ, 2 = Trung bình, 3 = Nghiêm trọng):",
        );
      } while (!["1", "2", "3"].includes(severityLevel));
    }
    let content = prompt(
      "Nhập nội dung ngắn gọn (chỉ để tham khảo, không dùng tính toán):",
    );
    if (feedbackType === "1") {
      if (severityLevel === "3") {
        alert("Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
        feedbackHeavy++;
      } else if (severityLevel === "2") {
        alert("Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
        feedbackMedium++;
      } else if (severityLevel === "1") {
        alert("Xử lý ngay tại quầy - Khiếu nại nhẹ");
        feedbackLight++;
      }
    } else if (feedbackType === "2") {
      alert("Cảm ơn! Đề xuất đã được ghi nhận");
      suggestedImprovements++;
    } else if (feedbackType === "3") {
      alert("Cảm ơn bạn đã phản hồi tích cực!");
      severityPositive++;
    }
  }
} while (response === "có");
alert(
  `Báo cáo chi tiết:\nT
  ổng số phản hồi/khiếu nại đã xử lý: ${totalRequests}\n
  Số khiếu nại nghiêm trọng (mức 3): ${feedbackHeavy}\n
  Số khiếu nại trung bình (mức 2): ${feedbackMedium}\n
  Số khiếu nại nhẹ (mức 1): ${feedbackLight}\n
  Số đề xuất cải thiện: ${suggestedImprovements}\n
  Số phản hồi tích cực: ${severityPositive}`,
);
