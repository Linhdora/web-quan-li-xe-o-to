//Toàn bộ headder động
//CONTACT_FUNCTION
function scrollToForm() {
    // 1. Lấy phần tử đích bằng ID (advise-contact)
    const targetElement = document.getElementById('advise-contact');
    
    // 2. Kiểm tra và thực hiện cuộn
    if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center' 
        });
    }
}
//Hiệu ứng nút bấm đầu 
const clickFormBtn = document.getElementById("click-form");
const clickBuyBtn = document.getElementById("click-buy");

// --- HIỆU ỨNG KHI DI CHUỘT VÀO (HOVER IN) ---
clickFormBtn.addEventListener("mouseenter", function() {
    clickBuyBtn.style.backgroundColor = "transparent"; // Đổi màu nền thành Đỏ
    clickBuyBtn.style.color = "#ffffff";          // Đổi màu chữ thành Trắng
    clickBuyBtn.style.border = "0.5px solid #ffffffff"  // Phóng to nhẹ
});

// --- HIỆU ỨNG KHI RỜI CHUỘT (HOVER OUT) ---
clickFormBtn.addEventListener("mouseleave", function() {
    clickBuyBtn.style.backgroundColor = "#335c96"; 
    clickBuyBtn.style.border = "none"         
});
//Tạo hiệu ứng nút 
const buttons =document.querySelectorAll(".btn")
buttons.forEach((button)=>{
  button.addEventListener("click",function(e){
    //lấy tọa độ button so với vp
    const buttonRect=e.target.getBoundingClientRect();
    console.log(buttonRect);
    //Lấy tọa độ chuột so với vp
    const x=e.clientX;
    const y=e.clientY;
    console.log(x,y);
    //Tính tọa đô chuột click so với button
    const xInside = x-buttonRect.left;
    const yInside=y-buttonRect.top;
    //Thêm thẻ span , để thêm class circle 
    const hinhTron =document.createElement("span");
    hinhTron.classList.add("circle")
    hinhTron.style.top=yInside+"px";
    hinhTron.style.left=xInside+"px";
    this.appendChild(hinhTron);
    setTimeOut(()=> hinhTron.remove(),500);
  });
});
//Tạo hiệu ứng form thông báo khi nhập sai
document.getElementById("advise-contact").addEventListener("submit", function(event) {
  event.preventDefault();
  
  const name = document.getElementById("username").value.trim();
  const moblie = document.getElementById("moblie").value.trim();
  
  // Lấy các element hiển thị lỗi riêng cho từng trường
  const nameError = document.getElementById("name-error");
  const moblieError = document.getElementById("moblie-error");
  
  // Reset tất cả thông báo lỗi
  nameError.textContent = "";
  moblieError.textContent = "";
  
  let hasError = false;
  
  // Kiểm tra tên
  if (name === "") {
    nameError.textContent = "⚠️ Bạn chưa nhập tên!";
    hasError = true;
  }
  
  // Kiểm tra số điện thoại
  if (moblie === "") {
    moblieError.textContent = "⚠️ Bạn chưa nhập số điện thoại!";
    hasError = true;
  } else {
    const mobliePattern = /^0\d{9}$/;
    if (!mobliePattern.test(moblie)) {
      moblieError.textContent = "⚠️ Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0!";
      hasError = true;
    }
  }
  
  // Nếu có lỗi thì dừng lại
  if (hasError) {
    return;
  }
  
  // Nếu đúng hết
  alert("✅ Gửi thành công!");
  this.reset();
});
