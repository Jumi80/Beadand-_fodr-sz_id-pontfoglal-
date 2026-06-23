export function showMessage(message, type = "error") {

    const messageBox = document.querySelector("#message-box");
    const overlay = document.querySelector("#message-overlay");

    messageBox.textContent = message;

    messageBox.classList.remove("hidden");
    overlay.classList.remove("hidden");

    messageBox.classList.remove("success");

    if (type === "success") {
        messageBox.classList.add("success");
    }

    setTimeout(function () {

        messageBox.classList.add("hidden");
        overlay.classList.add("hidden");

    }, 3000);
}