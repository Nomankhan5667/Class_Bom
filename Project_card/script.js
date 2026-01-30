function addComment() {
    document.getElementById("output").innerText =
        "You clicked on Comment 💬";
}

function sharePost() {
    document.getElementById("output").innerText =
        "Post shared successfully 🔗";
}

let likeCount = 0;

function likePost() {
    likeCount++;
    document.getElementById("output").innerText =
        `You liked this post ❤️ (${likeCount})`;
}

function addComment() {
    document.getElementById("output").innerText =
        "You clicked on Comment 💬";
}

function sharePost() {
    document.getElementById("output").innerText =
        "Post shared successfully 🔗";
}
