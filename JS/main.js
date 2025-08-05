let curdate = new Date()
let btn = document.querySelector('#calcBtn');
let dateOfBirth = {
    dayInput: document.querySelector('#day'),
    monthInput: document.querySelector('#month'),
    yearInput: document.querySelector('#year')
};

let yearNumber = document.querySelector('#yearNum');
let monthNumber = document.querySelector('#monthNum');
let dayNumber = document.querySelector('#dayNum');

function setError(input) {
    input.style.borderColor = '#ff3b3b';
    input.previousElementSibling.style.color = '#ff3b3b';
    input.nextElementSibling.style.display = 'block';
}

function setSuccess(input) {
    input.style.borderColor = '#00d800';
    input.previousElementSibling.style.color = '#00d800';
    input.nextElementSibling.style.display = 'none';
};

function validationInput(dayValue, monthValue, yearValue, date) {
    let isRealDate =
        date.getFullYear() === year &&
        date.getMonth() + 1 === month &&
        date.getDate() === day;

    if (isRealDate == false) {
        if (date.getFullYear() !== yearValue) {
            setError(dateOfBirth.yearInput);

        } else { setSuccess(dateOfBirth.yearInput); }

        if (yearValue > curdate.getFullYear() || yearValue == '') {
            setError(dateOfBirth.yearInput);

        } else { setSuccess(dateOfBirth.yearInput); }

        if (date.getMonth() + 1 !== monthValue) {
            setError(dateOfBirth.monthInput);

        } else { setSuccess(dateOfBirth.monthInput); }

        if (date.getDate() !== dayValue) {
            setError(dateOfBirth.dayInput);

        } else { setSuccess(dateOfBirth.dayInput); }

    } else {
        setSuccess(dateOfBirth.yearInput);
        setSuccess(dateOfBirth.monthInput);
        setSuccess(dateOfBirth.dayInput);
    };
};

btn.addEventListener('click', function calculateAge() {
    let dayValue = Number(dateOfBirth.dayInput.value);
    let monthValue = Number(dateOfBirth.monthInput.value);
    let yearValue = Number(dateOfBirth.yearInput.value);

    let date = new Date(yearValue, monthValue - 1, dayValue);
    validationInput(dayValue, monthValue, yearValue, date);

    let yearAge;
    let monthAge;
    let dayAge;

    let currentDate = {
        day: curdate.getDate(),
        month: curdate.getMonth() + 1,
        year: curdate.getFullYear()
    };

    if (getComputedStyle(dateOfBirth.dayInput).borderColor === 'rgb(0, 216, 0)' &&
        getComputedStyle(dateOfBirth.monthInput).borderColor === 'rgb(0, 216, 0)' &&
        getComputedStyle(dateOfBirth.yearInput).borderColor === 'rgb(0, 216, 0)') {

        yearAge = currentDate.year - yearValue;
        monthAge = currentDate.month - monthValue;
        dayAge = currentDate.day - dayValue;    

        if (monthValue > currentDate.month) {
            year -= 1;
            monthAge += 12;
        }

        if (dayValue > currentDate.day) {
            monthAge -= 1;
            let prevMonth = new Date(currentDate.year, currentDate.month - 1, 0);
            dayAge += prevMonth.getDate();
        }

        displayAge(yearAge, monthAge, dayAge)
    }
});

function displayAge(yearCount, monthCount, dayCount) {
    yearNumber.innerHTML = yearCount;
    monthNumber.innerHTML = monthCount;
    dayNumber.innerHTML = dayCount;
};