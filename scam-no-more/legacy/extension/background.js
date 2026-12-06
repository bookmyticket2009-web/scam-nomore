chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({id: "scam-shield", title: "Check with Scam Shield", contexts: ["selection"]});
});
chrome.contextMenus.onClicked.addListener(async (info) => {
  if (info.menuItemId !== "scam-shield") return;
  await chrome.storage.session.set({pending: info.selectionText});
  chrome.action.openPopup?.();
});
