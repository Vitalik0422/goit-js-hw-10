import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

class Timer {
  #selectedDate = null;
  #intervalId = null;
  #timerElement = null;
  #startBtn = null;

  constructor(timerElement) {
    this.#timerElement = timerElement;
    this.#initCalendar();
    this.#initStartBtn();
  }

  #initCalendar() {
    const dateInput = document.querySelector('#datetime-picker');
    flatpickr(dateInput, {
      enableTime: true,
      time_24hr: true,
      defaultDate: new Date(),
      minuteIncrement: 1,
      onClose: selectedDates => {
        this.#selectedDate = selectedDates[0];
        this.#stop();
        this.#validate();
      },
    });
  }

  #initStartBtn() {
    this.#startBtn = document.querySelector('[data-start]');
    this.#startBtn.addEventListener('click', () => this.#start());
  }

  #isFutureDate(date) {
    return date > Date.now();
  }

  #validate() {
    if (!this.#isFutureDate(this.#selectedDate)) {
      iziToast.error({
        title: 'Error',
        message: 'Please choose a date in the future',
        position: 'topRight',
        maxWidth: '300px',
      });
      this.#startBtn.disabled = true;
      return false;
    }
    this.#startBtn.disabled = false;
    return true;
  }

  #calcTimeLeft() {
    const ms = Date.parse(this.#selectedDate) - Date.now();
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    return {
      days: Math.floor(ms / day),
      hours: Math.floor((ms % day) / hour),
      minutes: Math.floor(((ms % day) % hour) / minute),
      seconds: Math.floor((((ms % day) % hour) % minute) / second),
    };
  }

  #showTimerValue(time) {
    Object.entries(time).forEach(([key, value]) => {
      this.#timerElement.querySelector(`[data-${key}]`).textContent = String(
        value
      ).padStart(2, '0');
    });
  }

  #resetTimerValue() {
    Array.from(this.#timerElement.querySelectorAll('.value')).forEach(
      item => (item.textContent = '00')
    );
  }

  #start() {
    this.#stop();
    this.#startBtn.disabled = true;
    document.querySelector('#datetime-picker').disabled = true;
    this.#intervalId = setInterval(() => {
      const time = this.#calcTimeLeft();
      if (Date.parse(this.#selectedDate) - Date.now() <= 0) {
        this.#stop();
        return;
      }
      this.#showTimerValue(time);
    }, 1000);
  }

  #stop() {
    document.querySelector('#datetime-picker').disabled = false;
    clearInterval(this.#intervalId);
    this.#resetTimerValue();
  }
}

const timer = new Timer(document.querySelector('.timer'));
