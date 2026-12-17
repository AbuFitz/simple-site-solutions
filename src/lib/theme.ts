/** Keeps the browser chrome (iOS status strip, Android address bar) the same colour as the page. */
export function syncThemeColor(dark: boolean) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#050506" : "#fbfbfc");
}
