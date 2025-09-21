// Hàm tiện ích để tạo độ trễ
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
document
  .getElementById("btnPageTongQuan")
  .addEventListener("click", async function () {
    try {
      const divContent = document.getElementById("content");
      divContent.innerHTML = `<div class="d-flex justify-content-center align-items-center" style="min-height: 200px;">
    <div class="text-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <div class="mt-2">Đang tải trang...</div>
    </div>
  </div>`;
      // 2. Thêm độ trễ 3 giây để kiểm tra hiệu ứng loading
      await delay(3000); // Tạm dừng 3 giây
      const response = await fetch("page/tongQuan.html");

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const html = await response.text();
      divContent.innerHTML = html;
    } catch (error) {
      console.error("There was an issue fetching the content:", error);
    }
  });
