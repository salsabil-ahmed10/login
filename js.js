document.addEventListener('DOMContentLoaded', function () {
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const strengthMeter = document.getElementById('strengthMeter');
    const passwordInfo = document.getElementById('passwordInfo');
    const confirmPasswordInfo = document.getElementById('confirmPasswordInfo');
    const progressBar = document.getElementById('progressBar');

    // 🟢 إنشاء الشروط ديناميكياً
    const requirements = {
        length: "At least 8 characters",
        uppercase: "At least 1 uppercase letter (A-Z)",
        number: "At least 1 number (0-9)",
        special: "At least 1 special character (@, $, %, etc.)"
    };

    const requirementsList = document.createElement("ul");
    for (let key in requirements) {
        let li = document.createElement("li");
        li.id = key;
        li.textContent = requirements[key];
        li.style.color = "red"; // البداية = الشرط غير متحقق
        requirementsList.appendChild(li);
    }
    passwordInfo.appendChild(requirementsList);

    // ✅ تحقق من قوة كلمة المرور + تحقق من الشروط
    passwordInput.addEventListener('input', function () {
        const password = passwordInput.value;
        let strength = 0;

        // تحقق من الطول
        const lengthValid = password.length >= 8;
        document.getElementById("length").style.color = lengthValid ? "green" : "red";
        if (lengthValid) strength++;

        // تحقق من الحروف الكبيرة
        const uppercaseValid = /[A-Z]/.test(password);
        document.getElementById("uppercase").style.color = uppercaseValid ? "green" : "red";
        if (uppercaseValid) strength++;

        // تحقق من وجود رقم
        const numberValid = /\d/.test(password);
        document.getElementById("number").style.color = numberValid ? "green" : "red";
        if (numberValid) strength++;

        // تحقق من وجود رمز خاص
        const specialValid = /[^a-zA-Z0-9]/.test(password);
        document.getElementById("special").style.color = specialValid ? "green" : "red";
        if (specialValid) strength++;

        // قوة الباسورد
        let message = '';
        switch (strength) {
            case 0:
            case 1:
                strengthMeter.className = 'strength-meter weak';
                message = 'Weak password';
                break;
            case 2:
                strengthMeter.className = 'strength-meter medium';
                message = 'Medium password';
                break;
            case 3:
            case 4:
                strengthMeter.className = 'strength-meter strong';
                message = 'Strong password';
                break;
        }

        // عرض رسالة القوة (مع حذف القديمة)
        const oldMsg = document.getElementById("strengthMsg");
        if (oldMsg) oldMsg.remove();

        const msgElement = document.createElement("p");
        msgElement.id = "strengthMsg";
        msgElement.textContent = message;
        passwordInfo.appendChild(msgElement);

        // تحديث شريط التقدم
        updateProgressBar();
    });

    // ✅ تحقق من تطابق كلمة المرور
    confirmPasswordInput.addEventListener('input', function () {
        if (confirmPasswordInput.value !== passwordInput.value) {
            confirmPasswordInfo.textContent = 'The password does not match.';
            confirmPasswordInfo.style.color = '#ff4d4d';
        } else {
            confirmPasswordInfo.textContent = 'The password matches';
            confirmPasswordInfo.style.color = '#2ecc71';
        }

        updateProgressBar();
    });

    // ✅ تحديث شريط التقدم بناءً على إكمال الحقول
    function updateProgressBar() {
        const inputs = document.querySelectorAll('input, select');
        let filledCount = 0;

        inputs.forEach(input => {
            if (input.value) filledCount++;
        });

        const progress = (filledCount / inputs.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    // ✅ إضافة مستمعين للحقول لتحديث شريط التقدم
    const allInputs = document.querySelectorAll('input, select');
    allInputs.forEach(input => {
        input.addEventListener('input', updateProgressBar);
        input.addEventListener('change', updateProgressBar);
    });

    // ✅ منع إرسال النموذج للمثال
    document.getElementById('registrationForm').addEventListener('submit', function (e) {
        e.preventDefault();
        alert('The form was submitted successfully!');
    });
});
