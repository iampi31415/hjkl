// How many pixels
const by = 60;
// Type of scrolling
const scrollMode = "smooth";

// Makes JS respond to press down of a key in your keyboard
document.body.addEventListener("keydown", control_keys(by, scrollMode));

// Respond to the keypresses when we are *not* typing
// So if you are on an input, textarea or editable html element
// It won't interfere with your typing.
function control_keys(by, mode){
  return (e) => {
      const config = {top:0, left:0, behavior:mode};
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable) return;
      switch (e.code){
     // key presses will execute this function
	 // they emit a code (a name) that we use for the action
     // of scrolling
      case "KeyJ":
          config.top=by
          return window.scrollBy(config);
      case "KeyK":
          config.top=-by
          return window.scrollBy(config);
      case "KeyL":
          config.left=by
          return window.scrollBy(config);
      case "KeyH":
          config.left=-by
          return window.scrollBy(config);
      default:
        break
      }
    }
  }
