const items = document.querySelectorAll(".support-item");
const amountInput = document.getElementById("amount");
const donateBtn = document.getElementById("donateBtn");
const supportTypeInput = document.getElementById("supportType");

function updateButtonText() {
  const amount = Number(amountInput.value || 0);
  donateBtn.childNodes[0].textContent = `تبرع بمبلغ ${amount}$ `;
}

items.forEach((btn) => {
  btn.addEventListener("click", () => {
    items.forEach((x) => x.classList.remove("is-active"));
    btn.classList.add("is-active");

    // حفظ نوع الدعم
    const type = btn.dataset.type || "دعم عام";
    supportTypeInput.value = type;
  });
});

amountInput.addEventListener("input", () => {
  // منع القيم السالبة أو 0
  if (Number(amountInput.value) < 1) amountInput.value = 1;
  updateButtonText();
});

// أول تحميل
updateButtonText();

// مثال إجراء عند الضغط (بدون بوابة دفع حالياً)
donateBtn.addEventListener("click", () => {
  const amount = amountInput.value;
  const type = supportTypeInput.value;
  alert(`تم اختيار: ${type}\nالمبلغ: ${amount}$\n(هنا تربطها ببوابة الدفع لاحقاً)`);
});
