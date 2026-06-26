document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("wildlifeVideo");
    const actionButton = document.getElementById("videoActionButton");

    // Tracks if the video is completely hidden or in play/pause state
    let isHidden = false;

    // Synchronize button text if native video controls are used instead of the button
    video.addEventListener('play', () => {
        actionButton.textContent = "Hide Video";
    });

    video.addEventListener('pause', () => {
        actionButton.textContent = "Play Video";
    });

    actionButton.addEventListener("click", () => {
        if (video.paused && !isHidden) {
            // Context 1: If visible but not playing, play it
            video.play();
            actionButton.textContent = "Hide Video";
        } else {
            // Context 2: If it is playing or visible, pause it and toggle visibility
            video.pause();
            
            // Toggle the CSS hidden state class on the wrapper container
            const videoWrapper = video.parentElement;
            videoWrapper.classList.toggle("video-hidden");
            
            isHidden = videoWrapper.classList.contains("video-hidden");
            
            if (isHidden) {
                actionButton.textContent = "Show & Play Video";
            } else {
                actionButton.textContent = "Play Video";
            }
        }
    });
});