var mainVolume = 0;
var soundChannels = {};
var soundEnabled = false;

function updateVolume() {
  mainVolume = getVolume()
  setVolume(mainVolume);
  toggleIcon();
}

function getVolume() {
  return document.getElementById("audioVolume").value / 100;
}

function setVolume(val) {
  document.getElementById("uiCancel").volume = val;
  document.getElementById("uiConfirm").volume = val;
  document.getElementById("uiMove").volume = val;
  document.getElementById("mainTheme").volume = val;
}

function toggleSounds() {
  soundEnabled = !soundEnabled;
  if (soundEnabled) {
    playTheme();
  } else {
    pauseTheme();
  }
  toggleIcon();
}

function toggleIcon() {
  var enableButton = document.getElementById("enableButton");
  var disableButton = document.getElementById("disableButton");
  if (soundEnabled) {
    disableButton.style.display = 'inline-block';
    enableButton.style.display = 'none';
    showVolume();
  } else {
    enableButton.style.display = 'inline-block';
    disableButton.style.display = 'none';
    hideVolume();
  }
}

function hideVolume() {
  var sliderContainer = document.getElementById("sliderContainer");
  sliderContainer.style.contentVisibility = 'hidden';
}

function showVolume() {
  var sliderContainer = document.getElementById("sliderContainer");
  sliderContainer.style.contentVisibility = 'visible';
}

function playTheme() {
  document.getElementById("mainTheme").load();
  document.getElementById("mainTheme").play();
}

function pauseTheme() {
  document.getElementById("mainTheme").pause();
}

function playUIMove() {
  if (!soundEnabled) {
    return;
  }
  document.getElementById("uiMove").load();
  document.getElementById("uiMove").play();
}

function playUIConfirm() {
  if (!soundEnabled) {
    return;
  }
  document.getElementById("uiConfirm").load();
  document.getElementById("uiConfirm").play();
}

function playUICancel() {
  if (!soundEnabled) {
    return;
  }
  document.getElementById("uiCancel").load();
  document.getElementById("uiCancel").play();
}