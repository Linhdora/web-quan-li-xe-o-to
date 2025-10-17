// service.js - CÓ KÈM LOGIC SLIDER VÀ VALIDATE EMAIL

// Khởi tạo các biến điều khiển Slider
let currentStep = 1;
const steps = document.querySelectorAll('.process-step'); 
const totalSteps = steps.length;
const nextBtn = document.getElementById('next-step');
const prevBtn = document.getElementById('prev-step');
const indicator = document.getElementById('step-indicator');

// --- HÀM ĐIỀU KHIỂN SLIDER ---

function updateSlider() {
    steps.forEach(step => {
        const stepNum = parseInt(step.getAttribute('data-step'));
        step.classList.remove('active');
        if (stepNum === currentStep) {
            step.classList.add('active');
        }
    });

    prevBtn.disabled = (currentStep === 1);
    nextBtn.disabled = (currentStep === totalSteps);
    indicator.textContent = `Bước ${currentStep} / ${totalSteps}`;
}

function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        updateSlider();
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateSlider();
    }
}

// --- HÀM VALIDATE FORM (ĐÃ THÊM EMAIL) ---

function validateDeliveryForm(event) {
    event.preventDefault(); 
    
    const form = document.querySelector('.form-service form');
    const fullNameInput = document.getElementById('full-name');
    const phoneInput = document.getElementById('phone');
    // KHAI BÁO TRƯỜNG EMAIL MỚI
    const emailInput = document.getElementById('email'); 
    const addressInput = document.getElementById('address');

    const fullName = fullNameInput.value.trim();
    const phone = phoneInput.value.trim();
    // LẤY GIÁ TRỊ EMAIL
    const email = emailInput.value.trim(); 
    const address = addressInput.value.trim();

    let isValid = true;

    function markError(inputElement) {
        inputElement.classList.add('error'); 
        isValid = false;
    }

    function clearError(inputElement) {
        inputElement.classList.remove('error');
    }

    // Xóa các lỗi cũ
    clearError(fullNameInput);
    clearError(phoneInput);
    clearError(emailInput); // Xóa lỗi Email
    clearError(addressInput);

    // 1. Kiểm tra Họ và Tên
    if (fullName === '') {
        markError(fullNameInput);
    } 

    // 2. Kiểm tra Số Điện Thoại
    const cleanedPhone = phone.replace(/\D/g, ''); 
    const phoneRegex = /^\d{10,11}$/; 

    if (phone === '') {
        markError(phoneInput);
    } else if (!phoneRegex.test(cleanedPhone)) { 
        markError(phoneInput);
    } 
    
    // 3. KIỂM TRA EMAIL
    // Regex cơ bản kiểm tra định dạng email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        markError(emailInput);
    } else if (!emailRegex.test(email)) {
        markError(emailInput);
    }

    // 4. Kiểm tra Địa Chỉ
    if (address === '') {
        markError(addressInput);
    } 


    if (isValid) {
        alert('✅ Yêu cầu Giao Xe đã được gửi thành công!');
        form.reset(); 
    } else {
        alert('❌ Vui lòng kiểm tra và điền đầy đủ các trường bắt buộc (Các trường bị đánh dấu là lỗi).');
        const firstError = document.querySelector('.form-group .error');
        if (firstError) {
            firstError.focus();
        }
    }
}

// --- GẮN SỰ KIỆN KHI DOM ĐÃ SẴN SÀNG ---
document.addEventListener('DOMContentLoaded', function() {
    // 1. Gắn sự kiện cho Form
    const deliveryForm = document.querySelector('.form-service form');
    if (deliveryForm) {
        deliveryForm.addEventListener('submit', validateDeliveryForm);
    }

    // 2. Gắn sự kiện cho Slider
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', nextStep);
        prevBtn.addEventListener('click', prevStep);
    }
    
    if(totalSteps > 0) {
        updateSlider();
    }
});
// --- GẮN SỰ KIỆN KHI DOM ĐÃ SẴN SÀNG ---
document.addEventListener('DOMContentLoaded', function() {
    // 1. Gắn sự kiện cho Form
    const deliveryForm = document.querySelector('.form-service form');
    if (deliveryForm) {
        deliveryForm.addEventListener('submit', validateDeliveryForm);
    }

    // 2. Gắn sự kiện cho Slider
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', nextStep);
        prevBtn.addEventListener('click', prevStep);
    }
    
    // Khởi tạo trạng thái ban đầu cho Slider
    // Kiểm tra xem có bước nào được tìm thấy không trước khi gọi updateSlider
    if(totalSteps > 0) {
        updateSlider();
    }
});