// Sharing is optional. Saving the contact works without JavaScript.
const share = document.querySelector("button");
if (navigator.share) {
  share.hidden = false;
  share.addEventListener("click", async () => {
    try {
      await navigator.share({title: document.title, url: location.href});
    } catch (error) {
      if (error.name !== "AbortError") alert("Copy the page URL to share this card.");
    }
  });
}
