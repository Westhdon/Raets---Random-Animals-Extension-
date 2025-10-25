document.getElementById('openWindow').addEventListener('click', () => {
  chrome.windows.create({
    url: chrome.runtime.getURL('viewer.html'),
    type: 'popup',
    width: 800,
    height: 600
  });
});