// ---------- Plain JavaScript DOM Manipulation ----------

// 1️⃣ Access element using getElementById and change text + color
document.getElementById("mainTitle").innerHTML = "🌟 Dynamic DOM Manipulation Example";
document.getElementById("mainTitle").style.color = "purple";

// 2️⃣ Access elements using getElementsByTagName and change color
const paragraphs = document.getElementsByTagName("p");
for (let i = 0; i < paragraphs.length; i++) {
  paragraphs[i].style.color = "teal";
}

// 3️⃣ Access elements by class name and move their position
const infoElements = document.getElementsByClassName("info");
for (let i = 0; i < infoElements.length; i++) {
  infoElements[i].style.position = "relative";
  infoElements[i].style.left = "10px";
}

// 4️⃣ Change image source on button click
document.getElementById("changeImageBtn").addEventListener("click", function () {
  document.getElementById("myImage").src = "https://via.placeholder.com/200/ff7f7f/ffffff?text=New+Image";
});

// 5️⃣ Add text node dynamically
document.getElementById("addNodeBtn").addEventListener("click", function () {
  const newPara = document.createElement("p");
  const textNode = document.createTextNode("🆕 This is a dynamically added node!");
  newPara.appendChild(textNode);
  document.getElementById("nodeContainer").appendChild(newPara);
});

// 6️⃣ Delete last added node
document.getElementById("deleteNodeBtn").addEventListener("click", function () {
  const container = document.getElementById("nodeContainer");
  const lastChild = container.lastElementChild;
  if (lastChild && lastChild.tagName === "P") {
    container.removeChild(lastChild);
  } else {
    alert("No more nodes to delete!");
  }
});

// ---------- jQuery Operations ----------

$(document).ready(function () {

  // 7️⃣ Change button text using jQuery
  $("#jqueryBtn").click(function () {
    $(this).text("Button Text Changed with jQuery!");
  });

  // 8️⃣ Set background image using jQuery CSS property
  $("body").css({
    "background-image": "linear-gradient(135deg, #b2fefa, #0ed2f7)",
    "background-repeat": "no-repeat",
    "background-attachment": "fixed"
  });

  // 9️⃣ Access HTML form data using jQuery
  $("#showFormDataBtn").click(function () {
    const name = $("#username").val().trim();
    if (name === "") {
      alert("Please enter your name!");
    } else {
      alert("👋 Hello, " + name + "! (Accessed using jQuery)");
    }
  });

  // 🔟 Add attribute using jQuery
  $("#myImage").attr("alt", "Updated image via jQuery!");
});
