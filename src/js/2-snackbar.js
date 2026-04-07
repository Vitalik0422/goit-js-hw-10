import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
const promiseForm = document.querySelector('.form');
promiseForm.addEventListener('submit', e => {
  e.preventDefault();
  const { delay, state } = promiseForm.elements;
  genePromise(Number(delay.value), state.value);
  promiseForm.reset();
});
const genePromise = (delay, state) => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (state === 'fulfilled') {
        resolve(`✅ Fulfilled promise in ${delay}ms`);
      } else if (state === 'rejected') {
        reject(`❌ Rejected promise in ${delay}ms`);
      }
    }, delay);
  });
  promise
    .then(value => {
      iziToast.success({
        title: 'Success',
        message: value,
        position: 'topRight',
        maxWidth: '300px',
      });
    })
    .catch(value => {
      iziToast.error({
        title: 'Error',
        message: value,
        position: 'topRight',
        maxWidth: '300px',
      });
    });
};
