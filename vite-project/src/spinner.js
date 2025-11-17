import spinnerUrl from '../public/assets/icons/SvgSpinners270Ring.svg';

export function spinner(selector, position) {
  const el = `<img id="spinner" src="${spinnerUrl}" width="50"/>`;
  document.querySelector(selector).insertAdjacentHTML(position, el);
}
